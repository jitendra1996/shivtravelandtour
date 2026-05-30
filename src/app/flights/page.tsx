"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useReducer, Suspense } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteBreadcrumbs } from "@/components/layout/SiteBreadcrumbs";
import { FlightCard } from "@/components/flight/FlightCard";
import { FlightFilters } from "@/components/flight/FlightFilters";
import { FlightSearchForm } from "@/components/flight/FlightSearchForm";
import { FlightSearchLoader } from "@/components/flight/FlightSearchLoader";
import { fetchFlights } from "@/lib/api";
import { criteriaFromSearchParams } from "@/lib/search-params";
import { formatAirportLabel, formatAirportShort } from "@/lib/airport-labels";
import {
  defaultFilterState,
  filterFlights,
  sortFlights,
  type FilterState,
  type SortKey,
} from "@/lib/flight-filters";
import type { FareDetails } from "@/types/fare";
import Link from "next/link";

type FlightsState = {
  flights: FareDetails[] | null;
  loading: boolean;
  error: string | null;
  sortKey: SortKey;
  filters: FilterState | null;
};

type FlightsAction =
  | { type: "start" }
  | { type: "no-criteria" }
  | { type: "success"; flights: FareDetails[] }
  | { type: "error"; message: string }
  | { type: "set-sort"; sortKey: SortKey }
  | { type: "set-filters"; filters: FilterState };

function flightsReducer(state: FlightsState, action: FlightsAction): FlightsState {
  switch (action.type) {
    case "start":
      return { ...state, loading: true, error: null };
    case "no-criteria":
      return { ...state, loading: false, flights: null, error: null, filters: null };
    case "success":
      return {
        ...state,
        loading: false,
        flights: action.flights,
        filters: defaultFilterState(action.flights),
      };
    case "error":
      return {
        ...state,
        loading: false,
        error: action.message,
        flights: [],
        filters: defaultFilterState([]),
      };
    case "set-sort":
      return { ...state, sortKey: action.sortKey };
    case "set-filters":
      return { ...state, filters: action.filters };
    default:
      return state;
  }
}

function FlightsInner() {
  const searchParams = useSearchParams();
  const apiCallSource =
    process.env.NEXT_PUBLIC_PKFARE_API_CALL_SOURCE ?? "SHIV_TRAVEL_WEB";

  const parsed = useMemo(
    () => criteriaFromSearchParams(searchParams, apiCallSource),
    [searchParams, apiCallSource]
  );

  const [{ flights, loading, error, sortKey, filters }, dispatch] = useReducer(
    flightsReducer,
    {
      flights: null,
      loading: true,
      error: null,
      sortKey: "price",
      filters: null,
    }
  );

  useEffect(() => {
    if (!parsed) {
      dispatch({ type: "no-criteria" });
      return;
    }
    let cancelled = false;
    (async () => {
      dispatch({ type: "start" });
      try {
        const data = await fetchFlights(parsed.criteria, parsed.apiCallSource);
        if (!cancelled) {
          dispatch({ type: "success", flights: data });
        }
      } catch (e) {
        if (!cancelled) {
          dispatch({
            type: "error",
            message: e instanceof Error ? e.message : "Search failed",
          });
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [parsed]);

  const visible = useMemo(() => {
    if (!flights || !filters) return [];
    return sortFlights(filterFlights(flights, filters), sortKey);
  }, [flights, filters, sortKey]);

  const routeLabel = parsed
    ? `${formatAirportShort(parsed.criteria.origin)} → ${formatAirportShort(parsed.criteria.destination)}`
    : undefined;

  return (
    <div className="app-page min-h-screen min-w-0 bg-[var(--background)]">
      <SiteHeader />
      {loading && parsed ? <FlightSearchLoader routeLabel={routeLabel} /> : null}
      <main className="mx-auto min-w-0 max-w-6xl px-3 py-3 sm:px-6 sm:py-8 lg:py-8">
        <SiteBreadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Flight results" },
          ]}
          className="mb-4 hidden lg:block md:mb-5"
        />
        {!parsed ? (
          <div className="rounded-xl border border-blue-200 bg-blue-50/80 p-6 text-blue-950">
            <p className="font-medium">Missing search parameters.</p>
            <Link
              href="/"
              className="mt-2 inline-block font-medium text-blue-800 underline decoration-blue-300 underline-offset-2 hover:text-blue-950"
            >
              Start a new search
            </Link>
          </div>
        ) : (
          <>
            <header className="app-section-card relative z-20 mb-4 min-w-0 px-3 py-3 max-lg:mx-0 max-lg:shadow-md sm:px-4 lg:-mx-6 lg:mb-8 lg:rounded-none lg:border-0 lg:border-b lg:border-slate-200/90 lg:bg-[var(--background)] lg:px-6 lg:pb-5 lg:pt-2 lg:shadow-[0_1px_0_rgba(15,23,42,0.06)] lg:sticky lg:top-14 lg:z-30 lg:backdrop-blur-md lg:supports-[backdrop-filter]:bg-[var(--background)]/88">
              <div className="mb-3 hidden sm:mb-4 lg:block">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-800">
                  Flight results
                </p>
                <h1 className="text-balance text-base font-bold leading-snug tracking-tight text-slate-900 sm:text-lg md:text-xl">
                  <span className="block sm:inline">
                    {formatAirportLabel(parsed.criteria.origin)}
                  </span>{" "}
                  <span className="my-0.5 block text-center text-slate-400 font-normal sm:my-0 sm:inline sm:px-2">
                    →
                  </span>{" "}
                  <span className="block sm:inline">
                    {formatAirportLabel(parsed.criteria.destination)}
                  </span>
                </h1>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {parsed.criteria.departureDate}
                  {parsed.criteria.tripType === "round-trip"
                    ? ` · Return ${parsed.criteria.returnDate}`
                    : ""}{" "}
                  · {parsed.criteria.adults} adult(s)
                  {parsed.criteria.children
                    ? `, ${parsed.criteria.children} child`
                    : ""}
                  {parsed.criteria.infants
                    ? `, ${parsed.criteria.infants} infant`
                    : ""}
                </p>
              </div>
              <Suspense
                fallback={
                  <div className="h-32 animate-pulse rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/60" />
                }
              >
                <FlightSearchForm variant="results" />
              </Suspense>
            </header>

            {error && (
              <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-red-800">
                {error}
              </div>
            )}

            {!loading && flights && filters && (
              <div className="grid min-w-0 gap-4 scroll-mt-4 max-lg:gap-4 sm:gap-6 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)] lg:gap-8">
                <FlightFilters
                  rawFlights={flights}
                  filters={filters}
                  onChange={(f) => dispatch({ type: "set-filters", filters: f })}
                  sortKey={sortKey}
                  onSortChange={(k) => dispatch({ type: "set-sort", sortKey: k })}
                />
                <div className="min-w-0 space-y-3 sm:space-y-4">
                  <p className="text-xs text-slate-500 sm:text-sm">
                    {visible.length} of {flights.length} results
                    <span className="hidden sm:inline"> (filters apply on this device)</span>
                  </p>
                  {visible.length === 0 ? (
                    <p className="text-slate-600">No flights match filters.</p>
                  ) : (
                    visible.map((f) => (
                      <FlightCard
                        key={f.id}
                        flight={f}
                        criteria={parsed.criteria}
                      />
                    ))
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default function FlightsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen flex-col bg-[var(--background)]">
          <SiteHeader />
          <div className="flex flex-1 items-center justify-center px-4">
            <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-8 shadow-lg">
              <div className="mx-auto h-12 w-12 animate-pulse rounded-xl bg-blue-100" />
              <p className="mt-4 text-center text-sm font-medium text-slate-600">
                Loading search…
              </p>
            </div>
          </div>
        </div>
      }
    >
      <FlightsInner />
    </Suspense>
  );
}
