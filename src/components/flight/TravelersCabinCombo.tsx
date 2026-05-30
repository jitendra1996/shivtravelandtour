"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import type { CabinClass } from "@/lib/search-params";

const CABIN_LABELS: Record<CabinClass, string> = {
  economy: "Economy",
  premium: "Premium economy",
  business: "Business",
  first: "First",
};

function buildSummary(
  adults: number,
  children: number,
  infants: number,
  cabin: CabinClass
): string {
  const bits: string[] = [];
  bits.push(`${adults} adult${adults !== 1 ? "s" : ""}`);
  if (children > 0) bits.push(`${children} child${children !== 1 ? "ren" : ""}`);
  if (infants > 0) bits.push(`${infants} infant${infants !== 1 ? "s" : ""}`);
  return `${bits.join(", ")} · ${CABIN_LABELS[cabin]}`;
}

type Props = {
  adults: number;
  children: number;
  infants: number;
  cabinClass: CabinClass;
  onAdultsChange: (n: number) => void;
  onChildrenChange: (n: number) => void;
  onInfantsChange: (n: number) => void;
  onCabinChange: (c: CabinClass) => void;
  embedBar?: boolean;
};

export function TravelersCabinCombo({
  adults,
  children,
  infants,
  cabinClass,
  onAdultsChange,
  onChildrenChange,
  onInfantsChange,
  onCabinChange,
  embedBar = false,
}: Props) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const [panelBox, setPanelBox] = useState({ top: 0, left: 0, width: 340 });

  useEffect(() => {
    setMounted(true);
  }, []);

  useLayoutEffect(() => {
    if (!open || !triggerRef.current) return;
    const update = () => {
      const el = triggerRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const w = Math.min(360, window.innerWidth - 16);
      let left = r.right - w;
      left = Math.max(8, Math.min(left, r.left));
      if (left + w > window.innerWidth - 8) {
        left = window.innerWidth - w - 8;
      }
      setPanelBox({
        top: r.bottom + 8,
        left: Math.max(8, left),
        width: w,
      });
    };
    update();
    window.addEventListener("scroll", update, true);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update, true);
      window.removeEventListener("resize", update);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    let removeDoc: (() => void) | undefined;
    const t = window.setTimeout(() => {
      const onDoc = (e: MouseEvent) => {
        const n = e.target as Node;
        if (rootRef.current?.contains(n) || panelRef.current?.contains(n)) {
          return;
        }
        setOpen(false);
      };
      document.addEventListener("mousedown", onDoc);
      removeDoc = () => document.removeEventListener("mousedown", onDoc);
    }, 0);
    return () => {
      window.clearTimeout(t);
      removeDoc?.();
    };
  }, [open]);

  const summary = buildSummary(adults, children, infants, cabinClass);

  const panelContent = (
    <div className="space-y-4">
      <StepperRow
        label="Adults"
        sub="12+ years"
        value={adults}
        min={1}
        max={9}
        onChange={onAdultsChange}
      />
      <StepperRow
        label="Children"
        sub="2–11 years"
        value={children}
        min={0}
        max={9}
        onChange={onChildrenChange}
      />
      <StepperRow
        label="Infants"
        sub="Under 2"
        value={infants}
        min={0}
        max={9}
        onChange={onInfantsChange}
      />
      <div>
        <label className="text-sm font-medium text-slate-800">Cabin class</label>
        <select
          value={cabinClass}
          onChange={(e) => onCabinChange(e.target.value as CabinClass)}
          className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
        >
          {(Object.keys(CABIN_LABELS) as CabinClass[]).map((k) => (
            <option key={k} value={k}>
              {CABIN_LABELS[k]}
            </option>
          ))}
        </select>
      </div>
    </div>
  );

  const floatingPanel =
    open &&
    mounted &&
    createPortal(
      <div
        ref={panelRef}
        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl ring-1 ring-blue-950/10"
        style={{
          position: "fixed",
          top: panelBox.top,
          left: panelBox.left,
          width: panelBox.width,
          zIndex: 9999,
        }}
        role="dialog"
        aria-label="Travelers and cabin"
      >
        {panelContent}
        <button
          type="button"
          className="mt-4 w-full rounded-xl bg-blue-900 py-2.5 text-sm font-semibold text-white hover:bg-blue-950"
          onClick={() => setOpen(false)}
        >
          Done
        </button>
      </div>,
      document.body
    );

  const trigger = (
    <button
      ref={triggerRef}
      type="button"
      onClick={() => setOpen((o) => !o)}
      aria-expanded={open}
      aria-haspopup="dialog"
      className={
        embedBar
          ? "flex min-h-[64px] w-full min-w-0 touch-manipulation items-center gap-2 px-3 py-3 text-left transition hover:bg-blue-50/50 active:bg-blue-50/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 sm:min-h-[72px] lg:min-h-0 lg:h-full lg:py-2.5"
          : "flex min-h-[52px] w-full items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-left shadow-sm transition hover:border-blue-200 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
      }
    >
      {embedBar ? (
        <>
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-800 sm:h-10 sm:w-10"
            aria-hidden
          >
            <UsersIcon />
          </span>
          <span className="min-w-0 flex-1 overflow-hidden text-left">
            <span className="block text-[10px] font-bold uppercase tracking-wide text-slate-500">
              Travelers
            </span>
            <span className="block truncate text-sm font-semibold text-slate-900">
              {summary}
            </span>
          </span>
          <ChevronDown open={open} />
        </>
      ) : (
        <>
          <span className="flex min-w-0 items-center gap-2 sm:gap-3">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600"
              aria-hidden
            >
              <UsersIcon />
            </span>
            <span className="min-w-0 truncate text-left text-sm font-semibold text-slate-900 sm:text-[15px]">
              {summary}
            </span>
          </span>
          <ChevronDown open={open} />
        </>
      )}
    </button>
  );

  const inlinePanel = open && !embedBar && (
    <div
      ref={panelRef}
      className="absolute left-0 right-0 top-full z-[220] mt-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl ring-1 ring-blue-950/5 sm:left-auto sm:min-w-[320px] sm:max-w-[90vw]"
      role="dialog"
      aria-label="Travelers and cabin"
    >
      {panelContent}
      <button
        type="button"
        className="mt-4 w-full rounded-xl bg-blue-900 py-2.5 text-sm font-semibold text-white hover:bg-blue-950"
        onClick={() => setOpen(false)}
      >
        Done
      </button>
    </div>
  );

  return (
    <div
      ref={rootRef}
      className={`relative flex h-full min-w-0 flex-col ${embedBar ? `${open ? "z-20" : "z-0"} lg:justify-center` : "gap-1.5"}`}
    >
      {!embedBar && (
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Travelers & cabin
        </span>
      )}
      {trigger}

      {embedBar ? floatingPanel : inlinePanel}
    </div>
  );
}

function StepperRow({
  label,
  sub,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  sub: string;
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4 last:border-0 last:pb-0">
      <div>
        <p className="font-semibold text-slate-900">{label}</p>
        <p className="text-xs text-slate-500">{sub}</p>
      </div>
      <div className="flex items-center gap-1">
        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-lg font-medium text-slate-700 hover:bg-blue-50/50 disabled:opacity-40"
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
          aria-label={`Decrease ${label}`}
        >
          −
        </button>
        <span className="w-8 text-center text-sm font-semibold tabular-nums">{value}</span>
        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-lg font-medium text-slate-700 hover:bg-blue-50/50 disabled:opacity-40"
          disabled={value >= max}
          onClick={() => onChange(Math.min(max, value + 1))}
          aria-label={`Increase ${label}`}
        >
          +
        </button>
      </div>
    </div>
  );
}

function UsersIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function ChevronDown({ open }: { open: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={`shrink-0 text-slate-400 transition ${open ? "rotate-180" : ""}`}
      aria-hidden
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}
