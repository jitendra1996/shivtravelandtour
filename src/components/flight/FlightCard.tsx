"use client";

import type { FareDetails } from "@/types/fare";
import { useRouter } from "next/navigation";
import { useFlightPortal } from "@/context/FlightPortalContext";
import type { SearchCriteria } from "@/lib/search-params";
import { AirlineLogo } from "@/components/flight/AirlineLogo";
import { formatAirportLabel } from "@/lib/airport-labels";

function SegmentBlock({ label, trip }: { label: string; trip: FareDetails["outboundTrip"] }) {
  if (!trip?.length) return null;
  return (
    <div className="relative mt-5 rounded-2xl border border-stone-200/60 bg-gradient-to-b from-stone-50/90 to-white px-4 py-4 sm:px-5">
      <div className="absolute left-4 top-0 h-px w-8 bg-blue-500/80 sm:left-5" aria-hidden />
      <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500">
        {label}
      </p>
      <ul className="space-y-4">
        {trip.map((s, i) => (
          <li
            key={`${s.flightNum}-${i}`}
            className="relative border-l-2 border-blue-200/90 pl-4 last:pb-0"
          >
            <div className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full border-2 border-blue-600 bg-white" />
            <div className="flex flex-wrap items-start gap-3">
              <AirlineLogo iata={s.airline} airlineName={s.airlineName} size={32} />
              <div className="min-w-0 flex-1 space-y-2">
                <p className="text-sm font-semibold text-slate-900">
                  {s.airlineName ? `${s.airlineName} (${s.airline})` : s.airline}{" "}
                  <span className="font-mono text-xs font-medium text-slate-600 tabular-nums">
                    {s.flightNum}
                  </span>
                </p>
                <div className="flex flex-col gap-2 text-sm text-slate-700 sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-2 sm:gap-y-1">
                  <span className="min-w-0 leading-snug">
                    <span className="font-mono text-base font-semibold tabular-nums text-slate-900">
                      {s.departureTime}
                    </span>{" "}
                    <span className="text-slate-600">
                      {formatAirportLabel(s.departureAirportCode, s.departureAirportName)}
                    </span>
                  </span>
                  <span className="hidden text-blue-600 sm:inline" aria-hidden>
                    →
                  </span>
                  <span className="min-w-0 leading-snug sm:ml-0">
                    <span className="font-mono text-base font-semibold tabular-nums text-slate-900">
                      {s.arrivalTime}
                    </span>{" "}
                    <span className="text-slate-600">
                      {formatAirportLabel(s.arrivalAirportCode, s.arrivalAirportName)}
                    </span>
                  </span>
                </div>
                <p className="text-xs font-medium text-slate-500">
                  Duration {s.journeyDuration}
                  {s.layoverDuration ? ` · Layover ${s.layoverDuration}` : ""}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

type Props = {
  flight: FareDetails;
  criteria: SearchCriteria;
};

export function FlightCard({ flight, criteria }: Props) {
  const router = useRouter();
  const { setSelection, apiCallSource } = useFlightPortal();

  const stops = flight.outboundTripDetails?.totalNumberOfStops ?? 0;
  const stopLabel =
    stops <= 0 ? "Nonstop" : stops === 1 ? "1 stop" : `${stops} stops`;

  const outbound0 = flight.outboundTrip[0];
  const inbound0 = flight.inboundTrip?.[0];
  const outboundLabel =
    outbound0?.airlineName ?? flight.platingCarrierName ?? flight.platingCarrier ?? "Airline";

  const onSelect = () => {
    setSelection(flight, criteria, apiCallSource);
    router.push("/book");
  };

  const priceStr = flight.totalAmount.toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

  return (
    <article
      className="group relative overflow-hidden rounded-3xl border border-blue-100/90 bg-white shadow-[0_4px_28px_-8px_rgba(15,23,42,0.12)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-blue-200/80 hover:shadow-[0_20px_48px_-12px_rgba(30,58,138,0.15)]"
    >
      <div
        className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-blue-600 via-sky-500 to-blue-800"
        aria-hidden
      />
      <div className="relative border-b border-stone-100/90 bg-gradient-to-br from-slate-50/80 via-white to-stone-50/40 px-5 pb-5 pt-6 sm:px-7 sm:pt-7">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-800/90">
              Flight offer
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-3">
                <AirlineLogo
                  iata={outbound0?.airline}
                  airlineName={outboundLabel}
                  size={48}
                  priority
                  className="ring-2 ring-white shadow-md"
                />
                {inbound0 ? (
                  <AirlineLogo
                    iata={inbound0.airline}
                    airlineName={inbound0.airlineName ?? inbound0.airline}
                    size={48}
                    className="ring-2 ring-white shadow-md"
                  />
                ) : null}
              </div>
              <div className="min-w-0">
                <p className="text-base font-semibold leading-snug text-slate-900">
                  {outboundLabel}
                </p>
                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-white px-2.5 py-0.5 text-xs font-medium text-slate-700 ring-1 ring-stone-200/80">
                    {stopLabel}
                  </span>
                  {inbound0 ? (
                    <span className="text-xs text-slate-600">
                      Return:{" "}
                      <span className="font-medium text-slate-800">
                        {inbound0.airlineName ?? inbound0.airline}
                      </span>
                    </span>
                  ) : null}
                </div>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-t border-stone-200/60 pt-4 text-sm text-slate-600">
              <span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Outbound
                </span>
                <span className="ml-2 font-medium text-slate-800">
                  {flight.outboundTripDetails?.totalJourneyDuration ?? "—"}
                </span>
              </span>
              {flight.inboundTripDetails ? (
                <span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Return
                  </span>
                  <span className="ml-2 font-medium text-slate-800">
                    {flight.inboundTripDetails.totalJourneyDuration}
                  </span>
                </span>
              ) : null}
            </div>
          </div>

          <div className="flex w-full flex-col items-stretch gap-3 sm:flex-row sm:items-end lg:w-auto lg:min-w-[200px] lg:flex-col lg:items-end">
            <div className="text-left sm:text-right">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                Total from
              </p>
              <p className="mt-1 font-mono text-2xl font-bold tracking-tight text-slate-900 tabular-nums sm:text-3xl md:text-4xl">
                <span className="text-lg font-semibold text-slate-600 sm:text-xl md:text-2xl">
                  {flight.currency}
                </span>{" "}
                {priceStr}
              </p>
            </div>
            <button
              type="button"
              onClick={onSelect}
              className="touch-manipulation rounded-2xl bg-gradient-to-r from-blue-900 to-blue-800 px-6 py-3.5 text-sm font-semibold tracking-wide text-white shadow-lg shadow-blue-950/30 transition hover:from-blue-800 hover:to-blue-700 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2"
            >
              Select flight
            </button>
          </div>
        </div>
      </div>

      <div className="px-5 pb-5 pt-1 sm:px-7 sm:pb-6">
        <SegmentBlock label="Outbound itinerary" trip={flight.outboundTrip} />
        {flight.inboundTrip && flight.inboundTrip.length > 0 ? (
          <SegmentBlock label="Return itinerary" trip={flight.inboundTrip} />
        ) : null}
      </div>
    </article>
  );
}
