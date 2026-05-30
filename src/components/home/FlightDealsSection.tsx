"use client";

import { useState } from "react";

import { flightDeals } from "@/config/site";

type DealTab = "international" | "domestic";

export function FlightDealsSection() {
  const [tab, setTab] = useState<DealTab>("international");

  return (
    <section id="flight-deals" className="relative overflow-hidden bg-[#eef3f8]">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        aria-hidden
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 24 24' fill='%230c2742'%3E%3Cpath d='M21 16v-2l-8-5V3.5a2 2 0 0 0-4 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z'/%3E%3C/svg%3E")`,
          backgroundSize: "120px 120px",
        }}
      />
      <div className="relative mx-auto max-w-6xl px-3 py-8 sm:px-6 sm:py-12">
        <ul className="flex flex-wrap justify-center gap-2 border-b border-slate-300 pb-3">
          {(
            [
              ["international", "International Flight Deals"],
              ["domestic", "Domestic Flight Deals"],
            ] as const
          ).map(([key, label]) => (
            <li key={key}>
              <button
                type="button"
                onClick={() => setTab(key)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  tab === key
                    ? "bg-[#e67e22] text-white shadow"
                    : "bg-white text-slate-700 hover:bg-slate-100"
                }`}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {flightDeals.map((deal) => (
            <article
              key={`${tab}-${deal.origin.iata}-${deal.destination.iata}-${deal.dates}`}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <p className="text-xs font-medium italic text-slate-600">{deal.dates}</p>
              <div className="mt-3 flex items-center justify-between gap-2 text-sm font-bold text-slate-900">
                <div className="text-center">
                  <span className="text-lg text-[#1b64a0]">{deal.origin.iata}</span>
                  <p className="text-xs font-normal text-slate-600">{deal.origin.city}</p>
                </div>
                <span className="text-slate-400" aria-hidden>
                  →
                </span>
                <div className="text-center">
                  <span className="text-lg text-[#1b64a0]">{deal.destination.iata}</span>
                  <p className="text-xs font-normal text-slate-600">
                    {deal.destination.city}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-right text-sm font-bold text-[#e67e22]">
                From ${deal.price.toFixed(2)}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
