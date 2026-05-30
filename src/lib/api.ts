import type { FareDetails } from "@/types/fare";
import { buildPkfareSearchBody, type SearchCriteria } from "@/lib/search-params";

/** pkfareAPI Express base, e.g. http://localhost:8000/api/v1 */
export const pkfareApiBase = process.env.NEXT_PUBLIC_PKFARE_API_BASE_URL?.trim() || "";

/** CRM API base, e.g. http://localhost:8003/api/v4 */
export const crmApiBase = process.env.NEXT_PUBLIC_CRM_API_BASE_URL?.trim() || "";

function requirePkfareApiBase(): string {
  if (!pkfareApiBase) {
    throw new Error(
      "NEXT_PUBLIC_PKFARE_API_BASE_URL is not set. Add it to .env.local (e.g. http://localhost:8000/api/v1) and restart the dev server."
    );
  }
  return pkfareApiBase;
}

const CRM_BOOKINGS_PATH = "/mtk-portal/bookings";

export async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init);
  const contentType = res.headers.get("content-type");
  const hasJson = contentType?.includes("application/json");
  const data = hasJson ? await res.json() : null;

  if (!res.ok) {
    const msg =
      (data &&
      typeof data === "object" &&
      "message" in data &&
      typeof (data as { message: unknown }).message === "string"
        ? (data as { message: string }).message
        : null) ?? `Request failed (${res.status})`;
    const err = new Error(msg) as Error & { status?: number; data?: unknown };
    err.status = res.status;
    err.data = data;
    throw err;
  }

  return data as T;
}

export async function fetchFlights(
  criteria: SearchCriteria,
  apiCallSource: string
): Promise<FareDetails[]> {
  const search = buildPkfareSearchBody(criteria);
  const json = await fetchJson<{
    success?: boolean;
    data?: FareDetails[];
    message?: string;
  }>(`${requirePkfareApiBase()}/flight-search`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ search, apiCallSource }),
  });
  if (!json.success || !Array.isArray(json.data)) {
    throw new Error(json.message ?? "Flight search failed");
  }
  return json.data;
}

export type FlightSearchPayload = {
  search: Record<string, unknown>;
  apiCallSource: string;
};

export async function postPreciseBooking(payload: Record<string, unknown>): Promise<unknown> {
  return fetchJson(`${requirePkfareApiBase()}/precise-booking`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

function normalizePortalReference(ref: unknown): unknown {
  if (typeof ref !== "string") return ref;
  if (/^fop/i.test(ref)) return ref.replace(/^fop/i, "mtk");
  return ref;
}

export type CompleteBookingPayload = {
  tripType: "one-way" | "round-trip";
  searchCriteria: SearchCriteria;
  selectedFlight: FareDetails;
  passengers: {
    title: string;
    firstName: string;
    lastName: string;
    dob: string;
    type: "ADT" | "CHD" | "INF";
  }[];
  contact: { email: string; phone: string; countryCode?: string };
  pkfarePreciseBookingPayload?: Record<string, unknown>;
  pkfareSearchPayload?: FlightSearchPayload;
  portalNotes?: string;
};

export type CompleteBookingResult = {
  success: boolean;
  crm: { success?: boolean; data?: unknown; message?: string };
  pkfare: unknown | null;
  message: string;
};

export async function completeBooking(
  payload: CompleteBookingPayload
): Promise<CompleteBookingResult> {
  const apiKey = process.env.NEXT_PUBLIC_ONLY_FLIGHT_CRM_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("NEXT_PUBLIC_ONLY_FLIGHT_CRM_API_KEY is not configured");
  }

  if (!payload.selectedFlight || typeof payload.selectedFlight !== "object") {
    throw new Error("selectedFlight is required");
  }
  if (!Array.isArray(payload.passengers) || payload.passengers.length === 0) {
    throw new Error("passengers array is required");
  }
  if (!payload.contact?.email || !payload.contact?.phone) {
    throw new Error("contact.email and contact.phone are required");
  }

  let pkfareBookingResponse: unknown;
  let pkfareBookingError: string | undefined;
  let pkfareBookingAttempted = false;

  if (payload.pkfarePreciseBookingPayload && typeof payload.pkfarePreciseBookingPayload === "object") {
    pkfareBookingAttempted = true;
    try {
      pkfareBookingResponse = await postPreciseBooking(payload.pkfarePreciseBookingPayload);
    } catch (e) {
      pkfareBookingError = e instanceof Error ? e.message : "PKFare precise-booking failed";
    }
  }

  const crmPayload = {
    tripType: payload.tripType ?? "one-way",
    searchCriteria: payload.searchCriteria ?? {},
    selectedFlight: payload.selectedFlight,
    passengers: payload.passengers,
    contact: {
      email: payload.contact.email,
      phone: payload.contact.phone,
      countryCode: payload.contact.countryCode,
    },
    pkfarePreciseBookingPayload: payload.pkfarePreciseBookingPayload,
    pkfareSearchPayload:
      payload.pkfareSearchPayload?.search && payload.pkfareSearchPayload.apiCallSource
        ? {
            search: payload.pkfareSearchPayload.search,
            apiCallSource: payload.pkfareSearchPayload.apiCallSource,
          }
        : undefined,
    pkfareBookingResponse,
    pkfareBookingError,
    pkfareBookingAttempted,
    portalNotes: payload.portalNotes,
  };

  const crmResult = await fetchJson<{
    success?: boolean;
    data?: unknown;
    message?: string;
  }>(`${crmApiBase}${CRM_BOOKINGS_PATH}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Mtk-Api-Key": apiKey,
    },
    body: JSON.stringify(crmPayload),
  });

  const crmData =
    crmResult && typeof crmResult === "object"
      ? (crmResult as { data?: unknown }).data
      : undefined;
  if (crmData && typeof crmData === "object") {
    const d = crmData as Record<string, unknown>;
    if ("portalReference" in d) {
      d.portalReference = normalizePortalReference(d.portalReference);
    }
  }

  return {
    success: true,
    crm: crmResult as CompleteBookingResult["crm"],
    pkfare: pkfareBookingResponse ?? null,
    message: pkfareBookingAttempted
      ? "Booking processed and sent to CRM"
      : "Booking saved to CRM (PKFare precise-booking skipped — no payload)",
  };
}

