export type TripType = "one-way" | "round-trip";

export type CabinClass = "economy" | "premium" | "business" | "first";

export type SearchCriteria = {
  tripType: TripType;
  origin: string;
  destination: string;
  departureDate: string;
  returnDate: string;
  adults: number;
  children: number;
  infants: number;
  cabinClass: CabinClass;
};

function normalizeApiCallSource(v: string | undefined | null): string {
  const s = String(v ?? "").trim();
  if (!s || s.includes("/") || s.includes("://") || s.length > 64) {
    return "SHIV_TRAVEL_WEB";
  }
  return s;
}

const CABIN_MAP: Record<CabinClass, string> = {
  economy: "Economy",
  premium: "Premium Economy",
  business: "Business",
  first: "First",
};

export function mapCabinToApi(c: string): string {
  const key = c as CabinClass;
  return CABIN_MAP[key] ?? "Economy";
}

export function buildPkfareSearchBody(criteria: SearchCriteria) {
  const cabin = mapCabinToApi(criteria.cabinClass);
  const legs =
    criteria.tripType === "round-trip"
      ? [
          {
            origin: criteria.origin.toUpperCase(),
            destination: criteria.destination.toUpperCase(),
            departureDate: criteria.departureDate,
            cabinClass: cabin,
          },
          {
            origin: criteria.destination.toUpperCase(),
            destination: criteria.origin.toUpperCase(),
            departureDate: criteria.returnDate,
            cabinClass: cabin,
          },
        ]
      : [
          {
            origin: criteria.origin.toUpperCase(),
            destination: criteria.destination.toUpperCase(),
            departureDate: criteria.departureDate,
            cabinClass: cabin,
          },
        ];

  return {
    adults: criteria.adults,
    children: criteria.children,
    infants: criteria.infants,
    searchAirLegs: legs,
  };
}

export function criteriaFromSearchParams(
  sp: URLSearchParams,
  apiCallSource: string
): { criteria: SearchCriteria; apiCallSource: string } | null {
  const origin = sp.get("origin")?.trim();
  const destination = sp.get("destination")?.trim();
  const departureDate = sp.get("departure") ?? "";
  const tripType = (sp.get("trip") as TripType) || "round-trip";
  if (!origin || !destination || !departureDate) return null;

  const returnDate = sp.get("return") ?? "";
  if (tripType === "round-trip" && !returnDate) return null;

  return {
    criteria: {
      tripType,
      origin,
      destination,
      departureDate,
      returnDate,
      adults: Math.max(1, Number(sp.get("adults")) || 1),
      children: Math.max(0, Number(sp.get("children")) || 0),
      infants: Math.max(0, Number(sp.get("infants")) || 0),
      cabinClass: (sp.get("cabin") as CabinClass) || "economy",
    },
    apiCallSource: normalizeApiCallSource(apiCallSource),
  };
}

export function buildSearchQueryString(c: SearchCriteria): string {
  const p = new URLSearchParams({
    trip: c.tripType,
    origin: c.origin,
    destination: c.destination,
    departure: c.departureDate,
    adults: String(c.adults),
    children: String(c.children),
    infants: String(c.infants),
    cabin: c.cabinClass,
  });
  if (c.tripType === "round-trip") p.set("return", c.returnDate);
  return p.toString();
}

