"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SiteHeader } from "@/components/layout/SiteHeader";
import {
  SiteBreadcrumbs,
  type BreadcrumbItem,
} from "@/components/layout/SiteBreadcrumbs";
import { useFlightPortal } from "@/context/FlightPortalContext";
import { completeBooking } from "@/lib/api";
import { AirlineLogo } from "@/components/flight/AirlineLogo";
import { formatAirportLabel } from "@/lib/airport-labels";
import {
  buildPkfareSearchBody,
  buildSearchQueryString,
  mapCabinToApi,
} from "@/lib/search-params";
import Link from "next/link";

type Pax = {
  title: string;
  firstName: string;
  lastName: string;
  dob: string;
  type: "ADT" | "CHD" | "INF";
};

const fieldClass =
  "mt-1.5 min-h-[44px] w-full max-w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-base text-slate-900 shadow-sm transition placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 sm:text-sm";

const labelClass = "text-xs font-semibold uppercase tracking-wide text-slate-500";

function formatTravelDate(iso: string) {
  if (!iso?.trim()) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function paxTypeLabel(t: Pax["type"]) {
  switch (t) {
    case "ADT":
      return "Adult";
    case "CHD":
      return "Child";
    case "INF":
      return "Infant";
    default:
      return t;
  }
}

function titleOptionsForType(type: Pax["type"]): string[] {
  if (type === "INF") return ["Inf"];
  if (type === "CHD") return ["Mstr", "Miss"];
  return ["Mr", "Mrs", "Ms", "Miss", "Dr"];
}

export default function BookPage() {
  const router = useRouter();
  const { selectedFlight, searchCriteria, apiCallSource, hydrateFromStorage } =
    useFlightPortal();
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("+1");
  const [passengers, setPassengers] = useState<Pax[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    hydrateFromStorage();
  }, [hydrateFromStorage]);

  useEffect(() => {
    if (!searchCriteria) return;
    const list: Pax[] = [];
    for (let i = 0; i < searchCriteria.adults; i++) {
      list.push({
        title: "Mr",
        firstName: "",
        lastName: "",
        dob: "",
        type: "ADT",
      });
    }
    for (let i = 0; i < searchCriteria.children; i++) {
      list.push({
        title: "Mstr",
        firstName: "",
        lastName: "",
        dob: "",
        type: "CHD",
      });
    }
    for (let i = 0; i < searchCriteria.infants; i++) {
      list.push({
        title: "Inf",
        firstName: "",
        lastName: "",
        dob: "",
        type: "INF",
      });
    }
    setPassengers(list);
  }, [searchCriteria]);

  const flight = selectedFlight;
  const criteria = searchCriteria;

  const updatePax = (i: number, patch: Partial<Pax>) => {
    setPassengers((prev) =>
      prev.map((p, idx) => (idx === i ? { ...p, ...patch } : p))
    );
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!flight || !criteria) return;
    setSubmitting(true);
    setErr(null);
    try {
      const search = buildPkfareSearchBody(criteria);
      const result = (await completeBooking({
        tripType: criteria.tripType,
        searchCriteria: criteria,
        selectedFlight: flight,
        passengers,
        contact: { email, phone, countryCode },
        pkfareSearchPayload: { search, apiCallSource },
      })) as { message?: string; crm?: { data?: { portalReference?: string } } };
      const ref = result?.crm?.data?.portalReference;
      setDone(ref ?? result?.message ?? "Booking received");
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Failed");
    } finally {
      setSubmitting(false);
    }
  };

  const priceStr =
    flight != null
      ? flight.totalAmount.toLocaleString(undefined, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
        })
      : "";

  const breadcrumbItems: BreadcrumbItem[] = [
    { label: "Home", href: "/" },
    ...(criteria
      ? [
          {
            label: "Flight results",
            href: `/flights?${buildSearchQueryString(criteria)}`,
          },
        ]
      : []),
    { label: "Book" },
  ];

  return (
    <div className="app-page min-h-screen min-w-0 bg-[var(--background)]">
      <SiteHeader />
      <main className="mx-auto min-w-0 max-w-3xl px-3 py-3 sm:px-5 sm:py-8 md:px-6 md:py-10 lg:max-w-4xl lg:py-10 xl:max-w-5xl">
        <SiteBreadcrumbs items={breadcrumbItems} className="mb-4 hidden sm:mb-6 lg:block" />
        {!flight || !criteria ? (
          <div className="rounded-2xl border border-blue-200 bg-blue-50/80 p-5 text-blue-950 shadow-sm sm:p-8">
            <p className="font-semibold">No flight selected</p>
            <p className="mt-2 text-sm text-blue-900/80">
              Choose a flight from your search results to continue.
            </p>
            <Link
              href="/flights"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-950 sm:w-auto sm:py-2.5"
            >
              Back to results
            </Link>
          </div>
        ) : done ? (
          <div className="relative overflow-hidden rounded-2xl border border-emerald-200/80 bg-white shadow-[0_4px_28px_-8px_rgba(15,23,42,0.1)] sm:rounded-3xl">
            <div
              className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-emerald-600 to-teal-700"
              aria-hidden
            />
            <div className="relative p-5 sm:p-8 md:p-10 md:pl-11">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100">
                <svg
                  className="h-7 w-7"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden
                >
                  <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h1 className="mt-5 text-balance font-serif text-xl font-semibold tracking-tight text-slate-900 sm:mt-6 sm:text-2xl md:text-[1.65rem]">
                Request received
              </h1>
              <p className="mt-2 text-slate-600">
                Thank you. Your booking details have been saved for our team.
              </p>
              <div className="mt-6 rounded-2xl border border-slate-100 bg-slate-50/80 px-5 py-4">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                  Reference
                </p>
                <p className="mt-1 break-words font-mono text-base font-semibold tabular-nums text-slate-900 sm:text-lg">
                  {done}
                </p>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-slate-500">
                PKFare ticketing runs when a precise-booking payload is supplied by your pricing
                flow. We will follow up using the contact details you provided.
              </p>
              <Link
                href="/"
                className="mt-6 inline-flex w-full min-h-[48px] items-center justify-center rounded-xl bg-blue-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-950 sm:mt-8 sm:w-auto"
              >
                Start a new search
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-8 sm:space-y-10">
            <header className="space-y-1.5 sm:space-y-1">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-800 sm:text-[11px]">
                Booking
              </p>
              <h1 className="text-balance font-serif text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl md:text-[2rem]">
                Passenger & contact
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                Enter details exactly as they appear on the travel document. We will use your
                contact information for confirmation and updates.
              </p>
            </header>

            {/* Itinerary — ticket-style summary */}
            <div className="relative overflow-hidden rounded-2xl border border-blue-100/90 bg-white shadow-[0_4px_28px_-8px_rgba(15,23,42,0.12)] sm:rounded-3xl">
              <div
                className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-blue-600 via-blue-500 to-blue-900"
                aria-hidden
              />
              <div className="relative border-b border-slate-100/90 bg-gradient-to-br from-[var(--brand-navy)] to-blue-900 px-3 py-4 text-white sm:px-6 sm:py-5 md:px-8 md:py-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-100/90">
                  Selected itinerary
                </p>
                <div className="mt-3 flex flex-col gap-4 sm:mt-4 sm:flex-row sm:items-start sm:justify-between md:items-center">
                  <div className="flex min-w-0 flex-1 items-start gap-3 sm:gap-4">
                    <AirlineLogo
                      iata={flight.outboundTrip[0]?.airline ?? flight.platingCarrier}
                      airlineName={
                        flight.outboundTrip[0]?.airlineName ??
                        flight.platingCarrierName ??
                        flight.platingCarrier
                      }
                      size={52}
                      className="shrink-0 ring-2 ring-white/30 shadow-lg"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="break-words text-sm font-medium leading-snug text-blue-50">
                        {flight.platingCarrierName ?? flight.platingCarrier}
                      </p>
                      <p className="mt-2 text-balance text-sm font-semibold leading-snug sm:text-base md:text-lg lg:text-xl">
                        <span className="block break-words sm:inline">
                          {formatAirportLabel(criteria.origin)}
                        </span>
                        <span className="mx-0 my-1 inline-block align-middle text-blue-200 sm:mx-2 sm:my-0" aria-hidden>
                          →
                        </span>
                        <span className="block break-words sm:inline">
                          {formatAirportLabel(criteria.destination)}
                        </span>
                      </p>
                    </div>
                  </div>
                  <div className="flex w-full min-w-0 items-center justify-between gap-3 border-t border-white/15 pt-3 sm:w-auto sm:shrink-0 sm:flex-col sm:items-end sm:justify-center sm:border-t-0 sm:pt-0 sm:text-right">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-blue-200/90 sm:w-full sm:text-right">
                      Total
                    </p>
                    <p className="font-mono text-lg font-bold tabular-nums tracking-tight sm:text-xl md:text-2xl">
                      <span className="break-words">
                        {flight.currency} {priceStr}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative overflow-x-hidden px-4 py-5 sm:px-8">
                <div
                  className="absolute left-0 right-0 top-0 flex justify-center gap-1 overflow-x-hidden border-t border-dashed border-slate-200/80 bg-[var(--background)] py-2"
                  aria-hidden
                >
                  {Array.from({ length: 24 }).map((_, i) => (
                    <span key={i} className="h-1 w-1 shrink-0 rounded-full bg-slate-300/80" />
                  ))}
                </div>
                <div className="pt-5 sm:pt-6">
                  <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
                    <div>
                      <dt className={labelClass}>Trip</dt>
                      <dd className="mt-1 text-sm font-semibold capitalize text-slate-900">
                        {criteria.tripType.replace("-", " ")}
                      </dd>
                    </div>
                    <div>
                      <dt className={labelClass}>Cabin</dt>
                      <dd className="mt-1 text-sm font-semibold text-slate-900">
                        {mapCabinToApi(criteria.cabinClass)}
                      </dd>
                    </div>
                    <div>
                      <dt className={labelClass}>Depart</dt>
                      <dd className="mt-1 text-sm font-semibold text-slate-900">
                        {formatTravelDate(criteria.departureDate)}
                      </dd>
                    </div>
                    {criteria.tripType === "round-trip" ? (
                      <div>
                        <dt className={labelClass}>Return</dt>
                        <dd className="mt-1 text-sm font-semibold text-slate-900">
                          {formatTravelDate(criteria.returnDate)}
                        </dd>
                      </div>
                    ) : null}
                  </dl>
                </div>
              </div>
            </div>

            {/* Contact */}
            <section className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_4px_28px_-8px_rgba(15,23,42,0.08)] sm:rounded-3xl">
              <div className="flex flex-col gap-2 border-b border-slate-100 bg-slate-50/60 px-4 py-3 sm:flex-row sm:items-center sm:gap-4 sm:px-6 sm:py-4 md:px-8">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-900 text-xs font-bold text-white">
                  1
                </span>
                <div>
                  <h2 className="text-base font-semibold text-slate-900">Contact details</h2>
                  <p className="text-xs text-slate-500">
                    Confirmation and urgent updates will be sent here.
                  </p>
                </div>
              </div>
              <div className="space-y-5 p-4 sm:p-6 md:p-8">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="min-w-0">
                    <label htmlFor="book-email" className={labelClass}>
                      Email
                    </label>
                    <input
                      id="book-email"
                      required
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className={fieldClass}
                    />
                  </div>
                  <div className="min-w-0 sm:col-span-2 lg:col-span-1">
                    <label htmlFor="book-phone" className={labelClass}>
                      Phone
                    </label>
                    <div className="mt-1.5 flex flex-col gap-3 sm:flex-row sm:gap-2">
                      <input
                        id="book-cc"
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        autoComplete="tel-country-code"
                        inputMode="tel"
                        className={`${fieldClass} w-full font-mono tabular-nums sm:w-28 sm:shrink-0 md:w-32`}
                        aria-label="Country calling code"
                      />
                      <input
                        id="book-phone"
                        required
                        type="tel"
                        autoComplete="tel-national"
                        inputMode="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Phone number"
                        className={`${fieldClass} min-w-0 flex-1`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Passengers */}
            <section className="space-y-4 sm:space-y-5">
              <div className="flex items-end justify-between gap-4">
                <div className="min-w-0">
                  <h2 className="text-base font-semibold text-slate-900 sm:text-lg">Travelers</h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500 sm:text-[13px]">
                    Legal names and dates of birth must match government-issued ID.
                  </p>
                </div>
              </div>
              <div className="space-y-4 sm:space-y-5">
                {passengers.map((p, i) => (
                  <div
                    key={i}
                    className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_4px_28px_-8px_rgba(15,23,42,0.08)] sm:rounded-3xl"
                  >
                    <div className="flex flex-col gap-2 border-b border-slate-100 bg-slate-50/50 px-4 py-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3 sm:px-5 md:px-6">
                      <div className="flex min-w-0 flex-1 items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-200/80 text-xs font-bold text-slate-700">
                          {i + 1}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-slate-900">
                            Traveler {i + 1} — {paxTypeLabel(p.type)}
                          </p>
                          <p className="text-[11px] font-medium text-slate-500">
                            Name must match travel document
                          </p>
                        </div>
                      </div>
                      <span className="self-start rounded-full bg-blue-50 px-3 py-1.5 text-[11px] font-semibold tabular-nums uppercase tracking-wide text-blue-900 ring-1 ring-blue-100 sm:self-center">
                        {p.type}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 sm:gap-5 sm:p-5 md:p-6">
                      <div className="sm:col-span-1">
                        <label htmlFor={`pax-title-${i}`} className={labelClass}>
                          Title
                        </label>
                        <select
                          id={`pax-title-${i}`}
                          value={p.title}
                          onChange={(e) => updatePax(i, { title: e.target.value })}
                          className={`${fieldClass} cursor-pointer appearance-none bg-[length:1rem] bg-[right_0.75rem_center] bg-no-repeat pr-10`}
                          style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2364748b'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                          }}
                        >
                          {titleOptionsForType(p.type).map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="hidden sm:block" aria-hidden />
                      <div>
                        <label htmlFor={`pax-fn-${i}`} className={labelClass}>
                          First name
                        </label>
                        <input
                          id={`pax-fn-${i}`}
                          required
                          autoComplete="given-name"
                          className={fieldClass}
                          placeholder="Given name"
                          value={p.firstName}
                          onChange={(e) => updatePax(i, { firstName: e.target.value })}
                        />
                      </div>
                      <div>
                        <label htmlFor={`pax-ln-${i}`} className={labelClass}>
                          Last name
                        </label>
                        <input
                          id={`pax-ln-${i}`}
                          required
                          autoComplete="family-name"
                          className={fieldClass}
                          placeholder="Family name"
                          value={p.lastName}
                          onChange={(e) => updatePax(i, { lastName: e.target.value })}
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor={`pax-dob-${i}`} className={labelClass}>
                          Date of birth
                        </label>
                        <input
                          id={`pax-dob-${i}`}
                          required
                          type="date"
                          className={fieldClass}
                          value={p.dob}
                          onChange={(e) => updatePax(i, { dob: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {err ? (
              <div
                className="rounded-2xl border border-red-200 bg-red-50/90 px-4 py-3 text-sm leading-relaxed text-red-900 shadow-sm break-words"
                role="alert"
              >
                {err}
              </div>
            ) : null}

            <div className="flex flex-col-reverse gap-3 border-t border-slate-200/80 pt-6 sm:flex-row sm:items-stretch sm:justify-between sm:pt-8 md:items-center">
              <button
                type="button"
                onClick={() => router.back()}
                className="touch-manipulation min-h-[48px] rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-400 hover:bg-slate-50 w-full sm:w-auto sm:min-w-[7rem]"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="touch-manipulation min-h-[48px] rounded-xl bg-blue-900 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-900/20 transition hover:bg-blue-950 disabled:opacity-55 w-full sm:w-auto sm:px-8"
              >
                {submitting ? "Submitting…" : "Confirm booking request"}
              </button>
            </div>
          </form>
        )}
      </main>
    </div>
  );
}
