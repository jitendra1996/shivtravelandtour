"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { FlightCalendarPanel } from "./FlightCalendarPanel";
import { formatChip, fromISO, todayISO } from "@/lib/calendar-utils";
import type { TripType } from "@/lib/search-params";

type Props = {
  tripType: TripType;
  departureDate: string;
  returnDate: string;
  onDepartChange: (v: string) => void;
  onReturnChange: (v: string) => void;
  embedBar?: boolean;
};

export function LandingDateRangeControl({
  tripType,
  departureDate,
  returnDate,
  onDepartChange,
  onReturnChange,
  embedBar = false,
}: Props) {
  const [open, setOpen] = useState(false);
  const [pickingStep, setPickingStep] = useState<1 | 2>(1);
  const [mounted, setMounted] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const [panelBox, setPanelBox] = useState({
    top: 0,
    left: 0,
    width: 720,
  });

  const today = todayISO();

  const [viewYear, setViewYear] = useState(() => {
    const p = fromISO(today);
    return p?.y ?? new Date().getFullYear();
  });
  const [viewMonthIndex, setViewMonthIndex] = useState(() => {
    const p = fromISO(today);
    return p?.m ?? new Date().getMonth();
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useLayoutEffect(() => {
    if (!open || !triggerRef.current) return;
    const p = departureDate ? fromISO(departureDate) : fromISO(today);
    if (p) {
      setViewYear(p.y);
      setViewMonthIndex(p.m);
    }
    const update = () => {
      const el = triggerRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const panelW = Math.min(720, window.innerWidth - 16);
      let left = r.left + r.width / 2 - panelW / 2;
      left = Math.max(8, Math.min(left, window.innerWidth - panelW - 8));
      setPanelBox({
        top: r.bottom + 8,
        left,
        width: panelW,
      });
    };
    update();
    window.addEventListener("scroll", update, true);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update, true);
      window.removeEventListener("resize", update);
    };
  }, [open, departureDate, today]);

  useEffect(() => {
    if (!open) return;
    if (tripType === "round-trip" && departureDate && !returnDate) {
      setPickingStep(2);
    } else {
      setPickingStep(1);
    }
  }, [open, tripType, departureDate, returnDate]);

  useEffect(() => {
    if (!open) return;
    let removeDoc: (() => void) | undefined;
    const t = window.setTimeout(() => {
      const onDoc = (e: MouseEvent) => {
        const n = e.target as Node;
        if (triggerRef.current?.contains(n) || panelRef.current?.contains(n)) {
          return;
        }
        setOpen(false);
      };
      document.addEventListener("mousedown", onDoc);
      removeDoc = () => document.removeEventListener("mousedown", onDoc);
    }, 0);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      removeDoc?.();
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const onDaySelect = (iso: string) => {
    if (iso < today) return;
    if (tripType === "one-way") {
      onDepartChange(iso);
      onReturnChange("");
      setOpen(false);
      return;
    }
    if (pickingStep === 1) {
      onDepartChange(iso);
      onReturnChange("");
      setPickingStep(2);
      return;
    }
    if (iso < departureDate) {
      onDepartChange(iso);
      onReturnChange("");
      setPickingStep(2);
      return;
    }
    onReturnChange(iso);
    setOpen(false);
    setPickingStep(1);
  };

  const openPicker = () => {
    if (tripType === "round-trip" && departureDate && !returnDate) {
      setPickingStep(2);
    } else {
      setPickingStep(1);
    }
    setOpen(true);
  };

  const panel =
    open &&
    mounted &&
    createPortal(
      <div
        ref={panelRef}
        className="max-h-[min(90vh,640px)] overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl ring-1 ring-blue-950/10"
        style={{
          position: "fixed",
          top: panelBox.top,
          left: panelBox.left,
          width: panelBox.width,
          zIndex: 9999,
        }}
        role="dialog"
        aria-label="Select travel dates"
      >
        <FlightCalendarPanel
          tripType={tripType}
          viewYear={viewYear}
          viewMonthIndex={viewMonthIndex}
          onViewChange={(y, m) => {
            setViewYear(y);
            setViewMonthIndex(m);
          }}
          depart={departureDate}
          returnDate={returnDate}
          minISO={today}
          pickingStep={pickingStep}
          onDaySelect={onDaySelect}
        />
      </div>,
      document.body
    );

  const dateLayoutClass =
    tripType === "round-trip"
      ? "flex-row items-center gap-2 sm:gap-3"
      : "items-center";

  return (
    <div
      className={`relative min-w-0 ${embedBar ? "h-full overflow-hidden" : "flex-1 xl:min-w-[280px]"}`}
    >
      <button
        ref={triggerRef}
        type="button"
        onClick={openPicker}
        className={`flex min-h-[64px] w-full min-w-0 touch-manipulation items-center gap-2 px-3 py-3 text-left transition hover:bg-blue-50/50 active:bg-blue-50/80 sm:min-h-[72px] lg:min-h-0 lg:h-full lg:py-2.5 ${embedBar ? "" : "items-stretch"}`}
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-800 sm:h-10 sm:w-10">
          <CalendarGlyph />
        </span>
        <span className={`flex min-w-0 flex-1 gap-2 ${dateLayoutClass}`}>
          <span className="min-w-0 flex-1 overflow-hidden">
            <span className="block text-[10px] font-bold uppercase tracking-wide text-slate-500">
              Depart
            </span>
            <span className="block truncate text-sm font-semibold text-slate-900">
              {departureDate ? formatChip(departureDate) : "Add date"}
            </span>
          </span>
          {tripType === "round-trip" && (
            <>
              <span className="hidden shrink-0 text-slate-300 sm:inline" aria-hidden>
                —
              </span>
              <span className="min-w-0 flex-1 overflow-hidden">
                <span className="block text-[10px] font-bold uppercase tracking-wide text-slate-500">
                  Return
                </span>
                <span className="block truncate text-sm font-semibold text-slate-900">
                  {returnDate ? formatChip(returnDate) : "Add date"}
                </span>
              </span>
            </>
          )}
        </span>
      </button>
      {panel}
    </div>
  );
}

function CalendarGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}
