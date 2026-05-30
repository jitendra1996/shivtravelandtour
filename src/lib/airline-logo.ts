import { airlinesImg } from "@/lib/airlineImgList";

/** Server + client: CDN base for `{base}/{IATA}.png` logos. */
export function getAirlineImageBase(): string | undefined {
  const raw =
    process.env.NEXT_PUBLIC_AIRLINE_IMAGE_URL?.trim() ||
    process.env.AIRLINE_IMAGE_URL?.trim();
  if (!raw) return undefined;
  return raw.replace(/\/+$/, "");
}

/** Client-safe logo base (NEXT_PUBLIC only — used if you must build CDN URLs in the browser). */
export function getAirlineImageBasePublic(): string | undefined {
  const raw = process.env.NEXT_PUBLIC_AIRLINE_IMAGE_URL?.trim();
  if (!raw) return undefined;
  return raw.replace(/\/+$/, "");
}

function carrierLookupVariants(raw: string): string[] {
  const t = raw.trim();
  if (!t) return [];
  const out: string[] = [];
  const push = (s: string) => {
    if (s && !out.includes(s)) out.push(s);
  };
  push(t);
  push(t.toUpperCase());
  push(t.toLowerCase());
  if (t.length === 2) push(t.toUpperCase());
  if (t.length === 3) {
    push(t.slice(0, 2).toUpperCase());
    push(t.slice(0, 2));
  }
  return out;
}

/** Canonical code used in `{base}/{code}.png` on the airline CDN. */
export function resolveAirlineLogoFileCode(raw: string | undefined | null): string | undefined {
  if (!raw?.trim()) return undefined;
  for (const c of carrierLookupVariants(raw)) {
    const found = airlinesImg.find((a) => a.iata === c);
    if (found) return found.iata;
  }
  const t = raw.trim();
  if (t.length >= 2) {
    const two = t.slice(0, 2).toUpperCase();
    if (/^[A-Z0-9]{2}$/.test(two)) return two;
  }
  return undefined;
}

/**
 * Direct CDN URL (bypasses Next). Prefer {@link airlineLogoDisplayUrl} in the UI so missing files
 * don’t surface as failed network requests to service workers.
 */
export function resolveAirlineLogoUrl(iata: string | undefined | null): string | undefined {
  const base = getAirlineImageBase();
  if (!base) return undefined;
  const code = resolveAirlineLogoFileCode(iata);
  if (!code) return undefined;
  return `${base}/${code}.png`;
}

/**
 * Same-origin URL for `<img src>`: returns 200 + PNG or SVG placeholder if CDN 404s / offline.
 */
export function airlineLogoDisplayUrl(iata: string | undefined | null): string | undefined {
  const code = resolveAirlineLogoFileCode(iata);
  if (!code) return undefined;
  return `/api/airline-logo/${encodeURIComponent(code)}`;
}

/** @deprecated use resolveAirlineLogoUrl */
export function airlineLogoUrl(iata: string | undefined | null): string | undefined {
  return resolveAirlineLogoUrl(iata);
}
