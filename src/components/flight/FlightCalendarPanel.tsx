"use client";

import {
  fromISO,
  monthMeta,
  shiftMonth,
  toISO,
  todayISO,
} from "@/lib/calendar-utils";
import type { TripType } from "@/lib/search-params";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

type Props = {
  tripType: TripType;
  /** First visible month */
  viewYear: number;
  viewMonthIndex: number;
  onViewChange: (year: number, monthIndex: number) => void;
  depart: string;
  returnDate: string;
  minISO: string;
  /** 1 = selecting departure, 2 = selecting return (round-trip only) */
  pickingStep: 1 | 2;
  onDaySelect: (iso: string) => void;
};

export function FlightCalendarPanel({
  tripType,
  viewYear,
  viewMonthIndex,
  onViewChange,
  depart,
  returnDate,
  minISO,
  pickingStep,
  onDaySelect,
}: Props) {
  const second = shiftMonth(viewYear, viewMonthIndex, 1);

  const hint =
    tripType === "one-way"
      ? "Select departure date"
      : pickingStep === 1
        ? "Select departure date"
        : "Select return date";

  return (
    <div className="w-[min(100vw-2rem,720px)] p-4 sm:p-5">
      <p className="mb-4 text-center text-sm font-medium text-slate-600">{hint}</p>
      <div className="flex flex-col gap-8 sm:flex-row sm:gap-10">
        <MonthGrid
          year={viewYear}
          monthIndex={viewMonthIndex}
          tripType={tripType}
          depart={depart}
          returnDate={returnDate}
          minISO={minISO}
          onDaySelect={onDaySelect}
          showNav="prev"
          onPrev={() => {
            const p = shiftMonth(viewYear, viewMonthIndex, -1);
            onViewChange(p.year, p.monthIndex);
          }}
          onNext={() => {
            const p = shiftMonth(viewYear, viewMonthIndex, 1);
            onViewChange(p.year, p.monthIndex);
          }}
        />
        <MonthGrid
          year={second.year}
          monthIndex={second.monthIndex}
          tripType={tripType}
          depart={depart}
          returnDate={returnDate}
          minISO={minISO}
          onDaySelect={onDaySelect}
          showNav="next"
          onPrev={() => {
            const p = shiftMonth(viewYear, viewMonthIndex, -1);
            onViewChange(p.year, p.monthIndex);
          }}
          onNext={() => {
            const p = shiftMonth(viewYear, viewMonthIndex, 1);
            onViewChange(p.year, p.monthIndex);
          }}
          className="hidden sm:block"
        />
      </div>
      <div className="mt-4 flex justify-between sm:hidden">
        <button
          type="button"
          onClick={() => {
            const p = shiftMonth(viewYear, viewMonthIndex, -1);
            onViewChange(p.year, p.monthIndex);
          }}
          className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-blue-50"
        >
          ← Prev
        </button>
        <button
          type="button"
          onClick={() => {
            const p = shiftMonth(viewYear, viewMonthIndex, 1);
            onViewChange(p.year, p.monthIndex);
          }}
          className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-blue-50"
        >
          Next →
        </button>
      </div>
    </div>
  );
}

function MonthGrid({
  year,
  monthIndex,
  tripType,
  depart,
  returnDate,
  minISO,
  onDaySelect,
  showNav,
  onPrev,
  onNext,
  className = "",
}: {
  year: number;
  monthIndex: number;
  tripType: TripType;
  depart: string;
  returnDate: string;
  minISO: string;
  onDaySelect: (iso: string) => void;
  showNav: "prev" | "next";
  onPrev: () => void;
  onNext: () => void;
  className?: string;
}) {
  const { firstWeekday, daysInMonth } = monthMeta(year, monthIndex);
  const title = new Date(year, monthIndex, 1).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
  });

  const cells: (number | null)[] = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);
  if (cells.length < 42) {
    while (cells.length < 42) cells.push(null);
  }

  const inRange = (iso: string): boolean => {
    if (tripType !== "round-trip" || !depart || !returnDate) return false;
    return iso > depart && iso < returnDate;
  };

  return (
    <div className={`min-w-[260px] flex-1 ${className}`}>
      <div className="mb-3 flex items-center justify-between gap-2">
        {showNav === "prev" ? (
          <button
            type="button"
            onClick={onPrev}
            className="rounded-lg p-2 text-slate-600 hover:bg-blue-50"
            aria-label="Previous month"
          >
            <ChevronLeft />
          </button>
        ) : (
          <span className="w-9" />
        )}
        <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
        {showNav === "next" ? (
          <button
            type="button"
            onClick={onNext}
            className="rounded-lg p-2 text-slate-600 hover:bg-blue-50"
            aria-label="Next month"
          >
            <ChevronRight />
          </button>
        ) : (
          <span className="w-9" />
        )}
      </div>
      <div className="grid grid-cols-7 gap-0.5 text-center text-[11px] font-medium text-slate-400">
        {WEEKDAYS.map((d) => (
          <div key={d} className="py-1">
            {d}
          </div>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-0.5">
        {cells.map((day, i) => {
          if (day === null) {
            return <div key={`e-${i}`} className="aspect-square" />;
          }
          const iso = toISO(year, monthIndex, day);
          const disabled = iso < minISO;
          const isDepart = depart === iso;
          const isReturn = returnDate === iso;
          const range = inRange(iso);
          const isToday = iso === todayISO();

          const isEndpoint = isDepart || isReturn;
          const cellClass = disabled
            ? "cursor-not-allowed text-slate-300"
            : isEndpoint
              ? "bg-blue-700 font-semibold text-white hover:bg-blue-800"
              : range
                ? "bg-blue-100 text-slate-900 hover:bg-blue-200"
                : "text-slate-800 hover:bg-blue-50";

          return (
            <button
              key={iso}
              type="button"
              disabled={disabled}
              onClick={() => !disabled && onDaySelect(iso)}
              className={`relative flex aspect-square items-center justify-center rounded-full text-sm font-medium transition ${cellClass} ${
                isToday && !isEndpoint ? "ring-1 ring-blue-600 ring-offset-1" : ""
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ChevronLeft() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}
