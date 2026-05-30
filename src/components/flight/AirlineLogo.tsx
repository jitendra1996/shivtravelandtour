"use client";

import { useState } from "react";
import { airlineLogoDisplayUrl } from "@/lib/airline-logo";

function FallbackPlane({ size }: { size: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      width={size * 0.5}
      height={size * 0.5}
      className="text-slate-500"
      aria-hidden
    >
      <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
    </svg>
  );
}

type Props = {
  iata?: string | null;
  airlineName?: string | null;
  size?: number;
  className?: string;
  /** unused; kept for API compatibility with previous next/image usage */
  priority?: boolean;
};

export function AirlineLogo({
  iata,
  airlineName,
  size = 40,
  className = "",
}: Props) {
  const [broken, setBroken] = useState(false);
  const src = airlineLogoDisplayUrl(iata ?? undefined);
  const alt = (airlineName?.trim() || iata?.trim() || "Airline").toString();

  if (!src || broken) {
    return (
      <div
        className={`flex shrink-0 items-center justify-center rounded-lg bg-slate-100 ${className}`}
        style={{ width: size, height: size }}
        title={alt}
      >
        <FallbackPlane size={size} />
      </div>
    );
  }

  return (
    // Plain <img>: matches dreamstravelandtours CDN usage and avoids next/image remotePatterns
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      className={`shrink-0 rounded-lg object-contain ${className}`}
      loading="lazy"
      decoding="async"
      onError={() => setBroken(true)}
    />
  );
}
