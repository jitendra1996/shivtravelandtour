"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
/** Full list synced from dreamstravelandtours (`scripts/export-airports-for-only-flight.ts`). */
import airports from "@/data/airports.json";
import type { AirportOption } from "@/types/fare";

const list = airports as AirportOption[];

type Props = {
  id: string;
  label: string;
  value: string;
  onChange: (iata: string) => void;
  placeholder?: string;
  variant?: "default" | "hero";
  /** Inline search-bar cell: no outer border, stacks with siblings */
  embedBar?: boolean;
};

export function AirportCombobox({
  id,
  label,
  value,
  onChange,
  placeholder = "City or airport code",
  variant = "default",
  embedBar = false,
}: Props) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [mounted, setMounted] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const anchorRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const [listBox, setListBox] = useState({ top: 0, left: 0, width: 320 });

  useEffect(() => {
    setMounted(true);
  }, []);

  const display = useMemo(() => {
    if (!value) return "";
    const found = list.find((a) => a.iata === value.toUpperCase());
    return found
      ? `${found.name} (${found.iata}) · ${found.city}, ${found.country}`
      : value.toUpperCase();
  }, [value]);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return list.slice(0, 12);
    return list
      .filter(
        (a) =>
          a.iata.toLowerCase().includes(s) ||
          a.city.toLowerCase().includes(s) ||
          a.name.toLowerCase().includes(s) ||
          a.country.toLowerCase().includes(s)
      )
      .slice(0, 25);
  }, [q]);

  useLayoutEffect(() => {
    if (!embedBar || !open || !anchorRef.current) return;
    const update = () => {
      const el = anchorRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const w = Math.min(320, window.innerWidth - 16);
      let left = r.left;
      left = Math.max(8, Math.min(left, window.innerWidth - w - 8));
      setListBox({
        top: r.bottom + 6,
        left,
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
  }, [embedBar, open]);

  useEffect(() => {
    if (!embedBar || !open) return;
    let removeDoc: (() => void) | undefined;
    const t = window.setTimeout(() => {
      const onDoc = (e: MouseEvent) => {
        const n = e.target as Node;
        if (rootRef.current?.contains(n) || listRef.current?.contains(n)) {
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
  }, [embedBar, open]);

  const inputClass = embedBar
    ? "min-h-[32px] min-w-0 w-full border-0 bg-transparent py-1.5 pr-9 text-[15px] font-semibold text-slate-900 outline-none placeholder:text-slate-400 focus:ring-0 sm:text-base"
    : variant === "hero"
      ? "min-h-[52px] w-full rounded-xl border border-slate-200/90 bg-white px-4 py-3 pr-10 text-[15px] text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
      : "rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none ring-sky-500/30 placeholder:text-slate-400 focus:border-sky-500 focus:ring-2";

  const labelClass = embedBar
    ? "mb-0.5 block text-[10px] font-bold uppercase tracking-wide text-slate-500"
      : variant === "hero"
      ? "text-xs font-semibold uppercase tracking-wide text-slate-500"
      : "text-xs font-medium text-slate-600";

  const listContent = filtered.map((a) => (
    <li key={a.iata}>
      <button
        type="button"
        className="flex w-full flex-col px-3 py-2.5 text-left text-sm hover:bg-blue-50/60"
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => {
          onChange(a.iata);
          setOpen(false);
          setQ("");
        }}
      >
        <span className="font-medium text-slate-900">
          {a.name} ({a.iata})
        </span>
        <span className="text-xs text-slate-500">
          {a.city}, {a.country}
        </span>
      </button>
    </li>
  ));

  const listClasses =
    "max-h-64 overflow-auto rounded-xl border border-slate-200 bg-white py-1 shadow-xl ring-1 ring-blue-950/5";

  const floatingList =
    embedBar &&
    open &&
    mounted &&
    createPortal(
      <ul
        ref={listRef}
        className={listClasses}
        style={{
          position: "fixed",
          top: listBox.top,
          left: listBox.left,
          width: listBox.width,
          zIndex: 9999,
        }}
        role="listbox"
        aria-label={`${label} suggestions`}
      >
        {listContent}
      </ul>,
      document.body
    );

  const inlineList = !embedBar && open && (
    <ul
      ref={listRef}
      className={`absolute top-full z-[220] mt-1.5 w-[min(100vw-2rem,320px)] sm:w-full ${listClasses}`}
      role="listbox"
      aria-label={`${label} suggestions`}
    >
      {listContent}
    </ul>
  );

  return (
    <div
      ref={rootRef}
      className={`relative flex min-w-0 flex-col ${embedBar ? "h-full justify-center px-3 py-3 sm:px-4 lg:min-h-0 lg:py-2.5" : "gap-1.5"}`}
    >
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <div ref={anchorRef} className="relative min-w-0">
        <input
          id={id}
          autoComplete="off"
          className={inputClass}
          placeholder={placeholder}
          value={open ? q : display}
          onFocus={() => {
            setOpen(true);
            setQ(display);
          }}
          onChange={(e) => {
            setQ(e.target.value);
            const upper = e.target.value.trim().toUpperCase();
            if (/^[A-Z]{3}$/.test(upper)) onChange(upper);
          }}
          onBlur={() => {
            if (embedBar) return;
            window.setTimeout(() => setOpen(false), 200);
          }}
        />
        {(variant === "hero" || embedBar) && (
          <span
            className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-slate-400"
            aria-hidden
          >
            <ChevronIcon />
          </span>
        )}
      </div>
      {embedBar ? floatingList : inlineList}
    </div>
  );
}

function ChevronIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}
