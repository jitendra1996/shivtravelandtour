"use client";

import { useMemo, useState, type ReactNode } from "react";
import type { FareDetails } from "@/types/fare";
import type { FilterState, SortKey } from "@/lib/flight-filters";
import {
  airlineLabel,
  defaultFilterState,
  uniqueAirlines,
  uniqueCabins,
} from "@/lib/flight-filters";

type Props = {
  rawFlights: FareDetails[];
  filters: FilterState;
  onChange: (f: FilterState) => void;
  sortKey: SortKey;
  onSortChange: (k: SortKey) => void;
};

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20";

const checkboxClass =
  "mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-blue-700 focus:ring-blue-500/30";

function Section({
  title,
  subtitle,
  children,
  className = "",
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-xl border border-slate-100/90 bg-white/90 p-4 shadow-sm shadow-blue-950/[0.03] ${className}`.trim()}>
      <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-900/85">
        {title}
      </h3>
      {subtitle ? (
        <p className="mt-1 text-xs leading-relaxed text-slate-500">{subtitle}</p>
      ) : null}
      <div className="mt-3">{children}</div>
    </div>
  );
}

function minutesToTime(m: number): string {
  const h = Math.floor(m / 60);
  const min = m % 60;
  return `${String(h).padStart(2, "0")}:${String(min).padStart(2, "0")}`;
}

function timeToMinutes(t: string): number {
  const [h, m] = t.split(":").map((x) => parseInt(x, 10));
  if (Number.isNaN(h)) return 0;
  return h * 60 + (Number.isNaN(m) ? 0 : m);
}

type AppliedChip = {
  id: string;
  label: string;
  onRemove: () => void;
};

const sortLabels: Record<SortKey, string> = {
  price: "Price — lowest first",
  duration: "Duration — shortest first",
  departure: "Departure — earliest first",
  arrival: "Arrival — earliest first",
};

function formatLayoverCap(minutes: number): string {
  const h = minutes / 60;
  if (h >= 24 && Number.isInteger(h / 24)) return `≤ ${h / 24}d layover`;
  if (Number.isInteger(h)) return `≤ ${h}h layover`;
  return `≤ ${h}h layover`;
}

export function FlightFilters({
  rawFlights,
  filters,
  onChange,
  sortKey,
  onSortChange,
}: Props) {
  const [airlineQuery, setAirlineQuery] = useState("");
  const [panelOpen, setPanelOpen] = useState(false);

  const airlines = useMemo(() => uniqueAirlines(rawFlights), [rawFlights]);
  const cabins = useMemo(() => uniqueCabins(rawFlights), [rawFlights]);
  const defaults = useMemo(() => defaultFilterState(rawFlights), [rawFlights]);
  const hasReturnLegs = useMemo(
    () => rawFlights.some((f) => (f.inboundTrip?.length ?? 0) > 0),
    [rawFlights]
  );

  const filteredAirlines = useMemo(() => {
    const q = airlineQuery.trim().toLowerCase();
    if (!q) return airlines;
    return airlines.filter((code) => {
      const label = airlineLabel(rawFlights, code).toLowerCase();
      return code.toLowerCase().includes(q) || label.includes(q);
    });
  }, [airlines, airlineQuery, rawFlights]);

  const toggleStop = (k: "nonstop" | "1" | "2plus") => {
    const next = new Set(filters.stops);
    if (next.has(k)) next.delete(k);
    else next.add(k);
    onChange({ ...filters, stops: next });
  };

  const setDeparturePreset = (depMin: number, depMax: number) => {
    onChange({ ...filters, depMin, depMax });
  };

  const currency =
    rawFlights.find((f) => f.currency)?.currency ?? "";

  const appliedChips = useMemo((): AppliedChip[] => {
    const def = defaults;
    const chips: AppliedChip[] = [];
    const cur = currency ? `${currency} ` : "";

    if (filters.priceMin !== def.priceMin || filters.priceMax !== def.priceMax) {
      chips.push({
        id: "price",
        label: `Price ${cur}${filters.priceMin}–${filters.priceMax}`.trim(),
        onRemove: () =>
          onChange({ ...filters, priceMin: def.priceMin, priceMax: def.priceMax }),
      });
    }

    if (filters.stops.size > 0) {
      const stopBits = [...filters.stops].map((k) =>
        k === "nonstop" ? "Nonstop" : k === "1" ? "1 stop" : "2+ stops"
      );
      chips.push({
        id: "stops",
        label: `Stops: ${stopBits.join(", ")}`,
        onRemove: () => onChange({ ...filters, stops: new Set() }),
      });
    }

    if (filters.depMin !== def.depMin || filters.depMax !== def.depMax) {
      chips.push({
        id: "dep",
        label: `Outbound dep ${minutesToTime(filters.depMin)}–${minutesToTime(filters.depMax)}`,
        onRemove: () =>
          onChange({ ...filters, depMin: def.depMin, depMax: def.depMax }),
      });
    }

    if (filters.arrMin !== def.arrMin || filters.arrMax !== def.arrMax) {
      chips.push({
        id: "arr",
        label: `Outbound arr ${minutesToTime(filters.arrMin)}–${minutesToTime(filters.arrMax)}`,
        onRemove: () =>
          onChange({ ...filters, arrMin: def.arrMin, arrMax: def.arrMax }),
      });
    }

    if (
      hasReturnLegs &&
      (filters.retDepMin !== def.retDepMin || filters.retDepMax !== def.retDepMax)
    ) {
      chips.push({
        id: "retDep",
        label: `Return dep ${minutesToTime(filters.retDepMin)}–${minutesToTime(filters.retDepMax)}`,
        onRemove: () =>
          onChange({
            ...filters,
            retDepMin: def.retDepMin,
            retDepMax: def.retDepMax,
          }),
      });
    }

    if (filters.maxDurationMin !== def.maxDurationMin) {
      chips.push({
        id: "duration",
        label: `Max journey ${Math.round(filters.maxDurationMin / 60)}h`,
        onRemove: () =>
          onChange({ ...filters, maxDurationMin: def.maxDurationMin }),
      });
    }

    if (filters.maxLayoverMin !== def.maxLayoverMin) {
      chips.push({
        id: "layover",
        label: formatLayoverCap(filters.maxLayoverMin),
        onRemove: () =>
          onChange({ ...filters, maxLayoverMin: def.maxLayoverMin }),
      });
    }

    if (filters.cabins.length > 0) {
      chips.push({
        id: "cabins",
        label: `Cabin: ${filters.cabins.join(", ")}`,
        onRemove: () => onChange({ ...filters, cabins: [] }),
      });
    }

    if (
      filters.airlines.length > 0 &&
      filters.airlines.length < airlines.length
    ) {
      const names = filters.airlines.map((c) => airlineLabel(rawFlights, c));
      const label =
        names.length <= 2
          ? names.join(", ")
          : `${names.slice(0, 2).join(", ")} +${names.length - 2}`;
      chips.push({
        id: "airlines",
        label: `Airlines: ${label}`,
        onRemove: () => onChange({ ...filters, airlines: [] }),
      });
    }

    if (sortKey !== "price") {
      chips.push({
        id: "sort",
        label: `Sort: ${sortLabels[sortKey]}`,
        onRemove: () => onSortChange("price"),
      });
    }

    return chips;
  }, [
    filters,
    defaults,
    currency,
    hasReturnLegs,
    airlines.length,
    rawFlights,
    sortKey,
    onChange,
    onSortChange,
  ]);

  const activeFilterCount = appliedChips.length;

  return (
    <aside className="relative overflow-hidden rounded-xl border border-blue-100/80 bg-gradient-to-b from-white via-white to-slate-50/60 shadow-md shadow-blue-950/10 ring-1 ring-blue-950/[0.06] sm:rounded-2xl lg:sticky lg:top-[calc(3.5rem+0.75rem)] lg:max-h-[calc(100dvh-5rem)] lg:self-start lg:overflow-y-auto">
      <div
        className="h-1 bg-gradient-to-r from-blue-900 via-blue-600 to-blue-800"
        aria-hidden
      />

      {/* Mobile / tablet: compact toolbar */}
      <div className="border-b border-slate-100/80 bg-white px-3 py-3 sm:px-4 lg:hidden">
        <div className="flex items-center gap-2">
          <label htmlFor="flight-sort-mobile" className="sr-only">
            Sort results
          </label>
          <select
            id="flight-sort-mobile"
            value={sortKey}
            onChange={(e) => onSortChange(e.target.value as SortKey)}
            className={`${inputClass} min-h-[44px] flex-1 cursor-pointer appearance-none bg-[length:1rem] bg-[right_0.75rem_center] bg-no-repeat pr-10 text-sm`}
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23475569'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
            }}
          >
            <option value="price">Price — lowest first</option>
            <option value="duration">Duration — shortest first</option>
            <option value="departure">Departure — earliest first</option>
            <option value="arrival">Arrival — earliest first</option>
          </select>
          <button
            type="button"
            onClick={() => setPanelOpen((o) => !o)}
            aria-expanded={panelOpen}
            className="touch-manipulation inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3.5 text-sm font-semibold text-blue-900 transition active:scale-[0.98] hover:bg-blue-100"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M4 6h16M4 12h10M4 18h16" strokeLinecap="round" />
            </svg>
            Filters
            {activeFilterCount > 0 ? (
              <span className="rounded-full bg-blue-900 px-1.5 py-0.5 text-[10px] font-bold text-white tabular-nums">
                {activeFilterCount}
              </span>
            ) : null}
          </button>
        </div>
        {!panelOpen && activeFilterCount > 0 ? (
          <ul className="mt-2.5 flex list-none gap-2 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {appliedChips.map((chip) => (
              <li key={chip.id} className="shrink-0">
                <span className="inline-flex max-w-[14rem] items-center gap-1 rounded-full border border-blue-200/90 bg-blue-50/90 py-1 pl-2.5 pr-1 text-[11px] font-medium text-blue-950">
                  <span className="truncate">{chip.label}</span>
                  <button
                    type="button"
                    onClick={chip.onRemove}
                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-blue-800 hover:bg-blue-100"
                    aria-label={`Remove filter: ${chip.label}`}
                  >
                    ×
                  </button>
                </span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className={`${panelOpen ? "block" : "hidden"} lg:block`}>
      <div className="border-b border-slate-100/80 bg-slate-50/50 px-4 py-4 sm:px-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-800/90">
          Refine results
        </p>
        <p className="mt-1 font-serif text-lg font-semibold tracking-tight text-slate-900">
          Filters
        </p>
        {appliedChips.length > 0 ? (
          <div className="mt-3 rounded-xl border border-slate-200/90 bg-white/90 px-3 py-2.5 shadow-sm shadow-blue-950/[0.04]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
              Applied
            </p>
            <ul className="mt-2 flex list-none flex-wrap gap-2 p-0" role="list">
              {appliedChips.map((chip) => (
                <li key={chip.id}>
                  <span className="inline-flex max-w-full items-center gap-1 rounded-full border border-blue-200/90 bg-blue-50/80 py-1 pl-2.5 pr-1 text-[11px] font-medium leading-tight text-blue-950">
                    <span className="min-w-0 break-words">{chip.label}</span>
                    <button
                      type="button"
                      onClick={chip.onRemove}
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-base leading-none text-blue-800/80 transition hover:bg-blue-100 hover:text-blue-950"
                      aria-label={`Remove filter: ${chip.label}`}
                    >
                      ×
                    </button>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        <button
          type="button"
          onClick={() => {
            onChange(defaultFilterState(rawFlights));
            onSortChange("price");
          }}
          className="mt-3 text-xs font-semibold text-blue-800 underline decoration-blue-300 underline-offset-4 transition hover:text-blue-950"
        >
          Reset all filters
        </button>
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <Section
          title="Sort by"
          subtitle="Order the list without changing your search."
          className="hidden lg:block"
        >
          <label htmlFor="flight-sort" className="sr-only">
            Sort results
          </label>
          <select
            id="flight-sort"
            value={sortKey}
            onChange={(e) => onSortChange(e.target.value as SortKey)}
            className={`${inputClass} cursor-pointer appearance-none bg-[length:1rem] bg-[right_0.75rem_center] bg-no-repeat pr-10`}
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23475569'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
            }}
          >
            <option value="price">Price — lowest first</option>
            <option value="duration">Duration — shortest first</option>
            <option value="departure">Departure — earliest first</option>
            <option value="arrival">Arrival — earliest first</option>
          </select>
        </Section>

        <Section
          title="Price"
          subtitle={currency ? `Total in ${currency}` : "Total fare range"}
        >
          <div className="flex items-center gap-2">
            <div className="min-w-0 flex-1">
              <label htmlFor="price-min" className="sr-only">
                Minimum price
              </label>
              <input
                id="price-min"
                type="number"
                min={0}
                className={inputClass}
                value={filters.priceMin}
                onChange={(e) =>
                  onChange({ ...filters, priceMin: Number(e.target.value) })
                }
              />
            </div>
            <span className="shrink-0 text-slate-300" aria-hidden>
              —
            </span>
            <div className="min-w-0 flex-1">
              <label htmlFor="price-max" className="sr-only">
                Maximum price
              </label>
              <input
                id="price-max"
                type="number"
                min={0}
                className={inputClass}
                value={filters.priceMax}
                onChange={(e) =>
                  onChange({ ...filters, priceMax: Number(e.target.value) })
                }
              />
            </div>
          </div>
        </Section>

        <Section title="Stops" subtitle="Show only selected connection types.">
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["nonstop", "Nonstop"],
                ["1", "1 stop"],
                ["2plus", "2+ stops"],
              ] as const
            ).map(([key, label]) => {
              const on = filters.stops.has(key);
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => toggleStop(key)}
                  className={`touch-manipulation rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                    on
                      ? "border-blue-700 bg-blue-900 text-white shadow-sm shadow-blue-900/20"
                      : "border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:text-slate-900"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-[11px] text-slate-500">
            Leave all unselected to include every stop count.
          </p>
        </Section>

        <Section
          title="Outbound departure"
          subtitle="First flight of your outbound journey."
        >
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setDeparturePreset(0, 24 * 60 - 1)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-blue-200 hover:bg-blue-50/50"
            >
              All day
            </button>
            <button
              type="button"
              onClick={() => setDeparturePreset(5 * 60, 12 * 60)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-blue-200 hover:bg-blue-50/50"
            >
              Morning
            </button>
            <button
              type="button"
              onClick={() => setDeparturePreset(12 * 60, 17 * 60)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-blue-200 hover:bg-blue-50/50"
            >
              Afternoon
            </button>
            <button
              type="button"
              onClick={() => setDeparturePreset(17 * 60, 23 * 60 + 59)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-blue-200 hover:bg-blue-50/50"
            >
              Evening
            </button>
          </div>
          <div className="mt-3 flex gap-2">
            <div className="min-w-0 flex-1">
              <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                From
              </label>
              <input
                type="time"
                value={minutesToTime(filters.depMin)}
                onChange={(e) =>
                  onChange({
                    ...filters,
                    depMin: timeToMinutes(e.target.value),
                  })
                }
                className={inputClass}
              />
            </div>
            <div className="min-w-0 flex-1">
              <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                To
              </label>
              <input
                type="time"
                value={minutesToTime(filters.depMax)}
                onChange={(e) =>
                  onChange({
                    ...filters,
                    depMax: timeToMinutes(e.target.value),
                  })
                }
                className={inputClass}
              />
            </div>
          </div>
        </Section>

        <Section
          title="Outbound arrival"
          subtitle="Landing time at your destination airport."
        >
          <div className="flex gap-2">
            <div className="min-w-0 flex-1">
              <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                From
              </label>
              <input
                type="time"
                value={minutesToTime(filters.arrMin)}
                onChange={(e) =>
                  onChange({
                    ...filters,
                    arrMin: timeToMinutes(e.target.value),
                  })
                }
                className={inputClass}
              />
            </div>
            <div className="min-w-0 flex-1">
              <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                To
              </label>
              <input
                type="time"
                value={minutesToTime(filters.arrMax)}
                onChange={(e) =>
                  onChange({
                    ...filters,
                    arrMax: timeToMinutes(e.target.value),
                  })
                }
                className={inputClass}
              />
            </div>
          </div>
        </Section>

        {hasReturnLegs ? (
          <Section
            title="Return departure"
            subtitle="First flight of your inbound journey (round-trip offers only)."
          >
            <div className="flex gap-2">
              <div className="min-w-0 flex-1">
                <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                  From
                </label>
                <input
                  type="time"
                  value={minutesToTime(filters.retDepMin)}
                  onChange={(e) =>
                    onChange({
                      ...filters,
                      retDepMin: timeToMinutes(e.target.value),
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div className="min-w-0 flex-1">
                <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                  To
                </label>
                <input
                  type="time"
                  value={minutesToTime(filters.retDepMax)}
                  onChange={(e) =>
                    onChange({
                      ...filters,
                      retDepMax: timeToMinutes(e.target.value),
                    })
                  }
                  className={inputClass}
                />
              </div>
            </div>
          </Section>
        ) : null}

        <Section
          title="Journey length"
          subtitle="Maximum total outbound travel time."
        >
          <label htmlFor="max-duration" className="sr-only">
            Max outbound duration in hours
          </label>
          <div className="flex items-center gap-2">
            <input
              id="max-duration"
              type="number"
              min={1}
              max={72}
              className={inputClass}
              value={Math.round(filters.maxDurationMin / 60)}
              onChange={(e) =>
                onChange({
                  ...filters,
                  maxDurationMin: Math.max(60, Number(e.target.value) * 60),
                })
              }
            />
            <span className="shrink-0 text-sm text-slate-600">hours</span>
          </div>
        </Section>

        <Section
          title="Layover"
          subtitle="Cap total layover time on the outbound (connections)."
        >
          <label htmlFor="max-layover" className="sr-only">
            Max layover hours
          </label>
          <div className="flex items-center gap-2">
            <input
              id="max-layover"
              type="number"
              min={0}
              max={72}
              step={0.5}
              className={inputClass}
              value={Math.round((filters.maxLayoverMin / 60) * 2) / 2}
              onChange={(e) => {
                const h = Number(e.target.value);
                onChange({
                  ...filters,
                  maxLayoverMin: Math.max(0, Math.round(h * 60)),
                });
              }}
            />
            <span className="shrink-0 text-sm text-slate-600">hours max</span>
          </div>
        </Section>

        {cabins.length > 0 ? (
          <Section title="Cabin" subtitle="Match outbound segment cabin.">
            <ul className="max-h-36 space-y-2 overflow-y-auto pr-1 text-sm text-slate-700">
              {cabins.map((c) => (
                <li key={c}>
                  <label className="flex cursor-pointer items-start gap-2.5">
                    <input
                      type="checkbox"
                      className={checkboxClass}
                      checked={filters.cabins.includes(c)}
                      onChange={() => {
                        const has = filters.cabins.includes(c);
                        onChange({
                          ...filters,
                          cabins: has
                            ? filters.cabins.filter((x) => x !== c)
                            : [...filters.cabins, c],
                        });
                      }}
                    />
                    <span className="leading-snug">{c}</span>
                  </label>
                </li>
              ))}
            </ul>
          </Section>
        ) : null}

        <Section title="Airlines" subtitle="Carriers on this itinerary.">
          {airlines.length > 6 ? (
            <input
              type="search"
              value={airlineQuery}
              onChange={(e) => setAirlineQuery(e.target.value)}
              placeholder="Search airline…"
              className={`${inputClass} mb-3`}
              aria-label="Filter airline list"
            />
          ) : null}
          <ul className="max-h-44 space-y-2 overflow-y-auto pr-1 text-sm">
            {filteredAirlines.length === 0 ? (
              <li className="text-xs text-slate-500">No matching airlines.</li>
            ) : (
              filteredAirlines.map((code) => (
                <li key={code}>
                  <label className="flex cursor-pointer items-start gap-2.5">
                    <input
                      type="checkbox"
                      className={checkboxClass}
                      checked={filters.airlines.includes(code)}
                      onChange={() => {
                        const has = filters.airlines.includes(code);
                        onChange({
                          ...filters,
                          airlines: has
                            ? filters.airlines.filter((a) => a !== code)
                            : [...filters.airlines, code],
                        });
                      }}
                    />
                    <span className="leading-snug">
                      {airlineLabel(rawFlights, code)}
                    </span>
                  </label>
                </li>
              ))
            )}
          </ul>
          {airlines.length > 1 ? (
            <div className="mt-3 flex flex-wrap gap-2 border-t border-slate-100 pt-3">
              <button
                type="button"
                onClick={() => onChange({ ...filters, airlines: [...airlines] })}
                className="text-xs font-semibold text-blue-800 hover:text-blue-950"
              >
                Select all
              </button>
              <span className="text-slate-300" aria-hidden>
                ·
              </span>
              <button
                type="button"
                onClick={() => onChange({ ...filters, airlines: [] })}
                className="text-xs font-semibold text-slate-600 hover:text-slate-900"
              >
                Clear
              </button>
            </div>
          ) : null}
        </Section>
      </div>
      </div>
    </aside>
  );
}
