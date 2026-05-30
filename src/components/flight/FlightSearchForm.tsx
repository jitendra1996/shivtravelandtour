"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { AirportCombobox } from "./AirportCombobox";
import { LandingDateRangeControl } from "./LandingDateRangeControl";
import { TravelersCabinCombo } from "./TravelersCabinCombo";
import {
  buildSearchQueryString,
  criteriaFromSearchParams,
  type CabinClass,
  type SearchCriteria,
  type TripType,
} from "@/lib/search-params";

export type FlightSearchFormVariant = "default" | "landing" | "results";

type FormProps = {
  variant?: FlightSearchFormVariant;
};

export function FlightSearchForm({ variant = "default" }: FormProps) {
  const router = useRouter();
  const urlParams = useSearchParams();
  const apiCallSource =
    process.env.NEXT_PUBLIC_PKFARE_API_CALL_SOURCE ?? "DREAMS_TRAVEL_WEB";

  const isLanding = variant === "landing";
  const isResults = variant === "results";
  const isBarLayout = isLanding || isResults;

  const [tripType, setTripType] = useState<TripType>("round-trip");
  const [origin, setOrigin] = useState("LAX");
  const [destination, setDestination] = useState("JFK");
  const [departureDate, setDepartureDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [cabinClass, setCabinClass] = useState<CabinClass>("economy");

  useEffect(() => {
    const parsed = criteriaFromSearchParams(urlParams, apiCallSource);
    if (!parsed) return;
    const c = parsed.criteria;
    setTripType(c.tripType);
    setOrigin(c.origin);
    setDestination(c.destination);
    setDepartureDate(c.departureDate);
    setReturnDate(c.returnDate);
    setAdults(c.adults);
    setChildren(c.children);
    setInfants(c.infants);
    setCabinClass(c.cabinClass);
  }, [urlParams, apiCallSource]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const c: SearchCriteria = {
      tripType,
      origin: origin.trim().toUpperCase(),
      destination: destination.trim().toUpperCase(),
      departureDate,
      returnDate: tripType === "round-trip" ? returnDate : "",
      adults,
      children,
      infants,
      cabinClass,
    };
    if (!c.origin || !c.destination || !c.departureDate) return;
    if (tripType === "round-trip" && !c.returnDate) return;
    router.push(`/flights?${buildSearchQueryString(c)}`);
  };

  const labelClass = isLanding
    ? "text-xs font-semibold uppercase tracking-wide text-slate-500"
    : "text-xs font-medium text-slate-600";
  const fieldClass = isLanding
    ? "min-h-[48px] w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 [color-scheme:light]"
    : "rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/25";
  const barTripPill = (active: boolean) => {
    if (isResults) {
      return `flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${
        active
          ? "bg-white text-slate-900 shadow-sm ring-1 ring-blue-200/90"
          : "text-slate-600 hover:text-slate-900"
      }`;
    }
    return `flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 ${
      active
        ? "bg-white text-slate-900 shadow-sm ring-1 ring-blue-100"
        : "text-slate-600 hover:text-slate-900"
    }`;
  };

  return (
    <form
      onSubmit={onSubmit}
      className={
        isLanding
          ? "max-w-full rounded-2xl border border-blue-100/80 bg-white p-3 shadow-2xl shadow-blue-950/10 ring-1 ring-blue-950/5 [color-scheme:light] sm:rounded-3xl sm:p-5 md:p-6 lg:p-8"
          : isResults
            ? "max-w-full rounded-xl border border-blue-100/90 bg-white p-2 shadow-lg shadow-blue-950/8 sm:rounded-2xl sm:p-3 md:p-4 lg:p-5"
            : "max-w-full rounded-2xl border border-blue-100/70 bg-white p-4 shadow-xl shadow-blue-950/8 sm:p-8"
      }
    >
      {!isBarLayout && (
        <div className="mb-6 flex flex-wrap gap-4 text-sm text-slate-700">
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="radio"
              name="trip"
              checked={tripType === "round-trip"}
              onChange={() => setTripType("round-trip")}
              className="text-blue-700"
            />
            Round-trip
          </label>
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="radio"
              name="trip"
              checked={tripType === "one-way"}
              onChange={() => setTripType("one-way")}
              className="text-blue-700"
            />
            One-way
          </label>
        </div>
      )}

      {isBarLayout ? (
        <>
          <div className={`${isResults ? "mb-3 sm:mb-4" : "mb-4 sm:mb-5"}`}>
            <span
              className={
                isResults
                  ? "text-[10px] font-semibold uppercase tracking-wide text-slate-500 sm:text-xs"
                  : labelClass
              }
            >
              Trip type
            </span>
            <div
              className={`mt-1.5 flex w-full max-w-full rounded-xl p-1 sm:mt-2 sm:inline-flex sm:max-w-md ${
                isResults ? "bg-slate-100/90" : "bg-slate-100/95"
              }`}
              role="radiogroup"
              aria-label="Trip type"
            >
              <button
                type="button"
                role="radio"
                aria-checked={tripType === "round-trip"}
                className={`${barTripPill(tripType === "round-trip")} min-h-[48px] sm:min-h-0`}
                onClick={() => setTripType("round-trip")}
              >
                Roundtrip
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={tripType === "one-way"}
                className={`${barTripPill(tripType === "one-way")} min-h-[48px] sm:min-h-0`}
                onClick={() => {
                  setTripType("one-way");
                  setReturnDate("");
                }}
              >
                One way
              </button>
            </div>
          </div>

          <div
            className={[
              "min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm sm:rounded-2xl",
              "flex flex-col divide-y divide-slate-200",
              "max-lg:overflow-visible",
              "lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(11rem,1.35fr)_minmax(9.5rem,11.5rem)_auto] lg:items-stretch lg:divide-x lg:divide-y-0 lg:gap-0 lg:bg-white",
            ].join(" ")}
          >
            <div className="min-w-0 bg-white lg:min-h-[4.25rem]">
              <AirportCombobox
                id="origin"
                label="From"
                value={origin}
                onChange={setOrigin}
                variant="hero"
                embedBar
                placeholder="Origin city or code"
              />
            </div>
            <div className="min-w-0 bg-white lg:min-h-[4.25rem]">
              <AirportCombobox
                id="destination"
                label="To"
                value={destination}
                onChange={setDestination}
                variant="hero"
                embedBar
                placeholder="Destination city or code"
              />
            </div>
            <div className="min-w-0 overflow-hidden bg-white lg:min-h-[4.25rem]">
              <LandingDateRangeControl
                embedBar
                tripType={tripType}
                departureDate={departureDate}
                returnDate={returnDate}
                onDepartChange={(v) => {
                  setDepartureDate(v);
                  if (returnDate && v && returnDate < v) setReturnDate("");
                }}
                onReturnChange={setReturnDate}
              />
            </div>
            <div className="min-w-0 overflow-hidden bg-white lg:min-h-[4.25rem]">
              <TravelersCabinCombo
                adults={adults}
                children={children}
                infants={infants}
                cabinClass={cabinClass}
                onAdultsChange={setAdults}
                onChildrenChange={setChildren}
                onInfantsChange={setInfants}
                onCabinChange={setCabinClass}
                embedBar
              />
            </div>
            <button
              type="submit"
              className={[
                "relative flex w-full shrink-0 touch-manipulation items-center justify-center gap-2.5 overflow-hidden bg-blue-800 px-5 py-4 text-base font-semibold tracking-wide text-white antialiased",
                "min-h-[52px] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 sm:min-h-[56px] sm:gap-3 sm:px-6 sm:text-[17px]",
                "max-lg:border-t max-lg:border-blue-400/25 max-lg:bg-gradient-to-br max-lg:from-blue-600 max-lg:via-blue-800 max-lg:to-blue-950",
                "max-lg:shadow-[0_12px_36px_-10px_rgba(30,58,138,0.45)] max-lg:active:scale-[0.98]",
                "lg:min-h-0 lg:w-auto lg:min-w-[7rem] lg:rounded-none lg:rounded-r-2xl lg:border-t-0 lg:bg-blue-700 lg:px-5 lg:py-4 lg:text-[15px] lg:shadow-none lg:hover:bg-blue-800 lg:active:scale-100",
              ].join(" ")}
            >
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/30 max-lg:flex lg:hidden"
                aria-hidden
              >
                <svg
                  className="h-[18px] w-[18px] text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.25"
                  strokeLinecap="round"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="M20 20l-4.3-4.3" />
                </svg>
              </span>
              <span>
                {isResults ? (
                  "Search again"
                ) : (
                  <>
                    <span className="lg:hidden">Search flights</span>
                    <span className="hidden lg:inline">Search</span>
                  </>
                )}
              </span>
            </button>
          </div>
        </>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          <AirportCombobox
            id="origin"
            label="From"
            value={origin}
            onChange={setOrigin}
            variant="default"
            placeholder="City or airport code"
          />
          <AirportCombobox
            id="destination"
            label="To"
            value={destination}
            onChange={setDestination}
            variant="default"
            placeholder="City or airport code"
          />
        </div>
      )}

      {!isBarLayout && (
        <>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1">
              <label htmlFor="depart" className={labelClass}>
                Departure
              </label>
              <input
                id="depart"
                type="date"
                required
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
                className={fieldClass}
              />
            </div>
            {tripType === "round-trip" && (
              <div className="flex flex-col gap-1">
                <label htmlFor="ret" className={labelClass}>
                  Return
                </label>
                <input
                  id="ret"
                  type="date"
                  required={tripType === "round-trip"}
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className={fieldClass}
                />
              </div>
            )}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
            <div className="flex flex-col gap-1">
              <label className={labelClass}>Adults</label>
              <input
                type="number"
                min={1}
                max={9}
                value={adults}
                onChange={(e) => setAdults(Number(e.target.value))}
                className={fieldClass}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className={labelClass}>Children</label>
              <input
                type="number"
                min={0}
                max={9}
                value={children}
                onChange={(e) => setChildren(Number(e.target.value))}
                className={fieldClass}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className={labelClass}>Infants</label>
              <input
                type="number"
                min={0}
                max={9}
                value={infants}
                onChange={(e) => setInfants(Number(e.target.value))}
                className={fieldClass}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className={labelClass}>Cabin</label>
              <select
                value={cabinClass}
                onChange={(e) => setCabinClass(e.target.value as CabinClass)}
                className={fieldClass}
              >
                <option value="economy">Economy</option>
                <option value="premium">Premium economy</option>
                <option value="business">Business</option>
                <option value="first">First</option>
              </select>
            </div>
          </div>
        </>
      )}

      {!isBarLayout && (
        <button
          type="submit"
          className="mt-8 flex min-h-[52px] w-full touch-manipulation items-center justify-center gap-2.5 rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-700 via-blue-800 to-blue-950 px-5 py-3.5 text-base font-semibold tracking-wide text-white shadow-[0_10px_32px_-8px_rgba(30,58,138,0.5)] transition-[transform,box-shadow,filter] duration-200 hover:brightness-[1.05] active:scale-[0.98] active:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 sm:min-h-[56px] sm:text-[17px] md:mx-auto md:max-w-md md:rounded-xl"
        >
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/25"
            aria-hidden
          >
            <svg
              className="h-4 w-4 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.25"
              strokeLinecap="round"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-4.3-4.3" />
            </svg>
          </span>
          Search flights
        </button>
      )}
      {isLanding && (
        <a
          href="#featured-deals"
          className="mt-4 block text-center text-sm font-medium text-blue-800 underline decoration-blue-300 underline-offset-2 hover:text-blue-950"
        >
          Low Air Fare
        </a>
      )}
    </form>
  );
}
