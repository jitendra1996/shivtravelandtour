"use client";

import { Suspense } from "react";
import {
  FlightSearchForm,
  type FlightSearchFormVariant,
} from "./FlightSearchForm";

export function FlightSearchFormShell({
  variant = "default",
}: {
  variant?: FlightSearchFormVariant;
}) {
  const fallback =
    variant === "landing" ? (
      <div className="h-72 animate-pulse rounded-2xl bg-white/40 sm:h-64" />
    ) : variant === "results" ? (
      <div className="h-48 animate-pulse rounded-xl bg-white shadow-sm sm:h-40 md:h-36 lg:h-32" />
    ) : (
      <div className="h-48 animate-pulse rounded-2xl bg-slate-100" />
    );
  return (
    <Suspense fallback={fallback}>
      <FlightSearchForm variant={variant} />
    </Suspense>
  );
}
