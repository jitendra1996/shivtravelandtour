import type { FareDetails } from "@/types/fare";
import {
  departureMinutesFromMidnight,
  getAirlinesFromFlight,
  getStopBucket,
  parseDurationToMinutes,
} from "./flight-helpers";

export type SortKey = "price" | "duration" | "departure" | "arrival";

export type FilterState = {
  priceMin: number;
  priceMax: number;
  airlines: string[];
  stops: Set<"nonstop" | "1" | "2plus">;
  depMin: number;
  depMax: number;
  arrMin: number;
  arrMax: number;
  retDepMin: number;
  retDepMax: number;
  maxDurationMin: number;
  maxLayoverMin: number;
  cabins: string[];
};

function lastOutboundArrivalMinutes(flight: FareDetails): number {
  const ob = flight.outboundTrip;
  const last = ob?.[ob.length - 1];
  return departureMinutesFromMidnight(last?.arrivalTime);
}

function firstInboundDepartureMinutes(flight: FareDetails): number | null {
  const inb = flight.inboundTrip;
  if (!inb?.length) return null;
  return departureMinutesFromMidnight(inb[0]?.departureTime);
}

export function defaultFilterState(flights: FareDetails[]): FilterState {
  const prices = flights.map((f) => f.totalAmount);
  const minP = prices.length ? Math.min(...prices) : 0;
  const maxP = prices.length ? Math.max(...prices) : 10000;
  return {
    priceMin: Math.floor(minP),
    priceMax: Math.ceil(maxP),
    airlines: [],
    stops: new Set(),
    depMin: 0,
    depMax: 24 * 60 - 1,
    arrMin: 0,
    arrMax: 24 * 60 - 1,
    retDepMin: 0,
    retDepMax: 24 * 60 - 1,
    maxDurationMin: 48 * 60,
    /** Upper bound on total outbound layover; default ~1 week so results are not over-filtered. */
    maxLayoverMin: 7 * 24 * 60,
    cabins: [],
  };
}

export function filterFlights(flights: FareDetails[], f: FilterState): FareDetails[] {
  return flights.filter((flight) => {
    if (flight.totalAmount < f.priceMin || flight.totalAmount > f.priceMax) return false;

    if (f.airlines.length > 0) {
      const flightAirlines = getAirlinesFromFlight(flight);
      const match = f.airlines.some((a) => flightAirlines.includes(a));
      if (!match) return false;
    }

    if (f.stops.size > 0) {
      const b = getStopBucket(flight);
      if (!f.stops.has(b)) return false;
    }

    const firstDep = flight.outboundTrip?.[0]?.departureTime;
    const depM = departureMinutesFromMidnight(firstDep);
    if (depM < f.depMin || depM > f.depMax) return false;

    const arrM = lastOutboundArrivalMinutes(flight);
    if (arrM < f.arrMin || arrM > f.arrMax) return false;

    const retDep = firstInboundDepartureMinutes(flight);
    if (retDep != null) {
      if (retDep < f.retDepMin || retDep > f.retDepMax) return false;
    }

    const durStr = flight.outboundTripDetails?.totalJourneyDuration;
    const durMin = parseDurationToMinutes(durStr);
    if (durMin > f.maxDurationMin) return false;

    const layMin = parseDurationToMinutes(flight.outboundTripDetails?.totalLayoverDuration);
    if (layMin > f.maxLayoverMin) return false;

    if (f.cabins.length > 0) {
      const ob = flight.outboundTrip ?? [];
      const matchCabin = ob.some((s) => {
        const c = (s.cabinClass ?? "").trim();
        return f.cabins.some((sel) => c.toLowerCase() === sel.toLowerCase());
      });
      if (!matchCabin) return false;
    }

    return true;
  });
}

export function sortFlights(flights: FareDetails[], key: SortKey): FareDetails[] {
  const copy = [...flights];
  copy.sort((a, b) => {
    if (key === "price") return a.totalAmount - b.totalAmount;
    if (key === "duration") {
      return (
        parseDurationToMinutes(a.outboundTripDetails?.totalJourneyDuration) -
        parseDurationToMinutes(b.outboundTripDetails?.totalJourneyDuration)
      );
    }
    if (key === "arrival") {
      return lastOutboundArrivalMinutes(a) - lastOutboundArrivalMinutes(b);
    }
    const da = departureMinutesFromMidnight(a.outboundTrip?.[0]?.departureTime);
    const db = departureMinutesFromMidnight(b.outboundTrip?.[0]?.departureTime);
    return da - db;
  });
  return copy;
}

export function uniqueAirlines(flights: FareDetails[]): string[] {
  const s = new Set<string>();
  for (const f of flights) {
    getAirlinesFromFlight(f).forEach((a) => s.add(a));
  }
  return [...s].sort();
}

export function uniqueCabins(flights: FareDetails[]): string[] {
  const s = new Set<string>();
  for (const f of flights) {
    for (const seg of f.outboundTrip ?? []) {
      const c = (seg.cabinClass ?? "").trim();
      if (c) s.add(c);
    }
  }
  return [...s].sort((a, b) => a.localeCompare(b));
}

export function airlineLabel(flights: FareDetails[], code: string): string {
  for (const f of flights) {
    for (const seg of [...(f.outboundTrip ?? []), ...(f.inboundTrip ?? [])]) {
      if (seg.airline === code && seg.airlineName?.trim()) {
        return `${seg.airlineName.trim()} (${code})`;
      }
    }
  }
  return code;
}
