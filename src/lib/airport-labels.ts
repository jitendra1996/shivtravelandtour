import { airports } from "@/data/airports";
import type { AirportOption } from "@/types/fare";

const list = airports as AirportOption[];
const byIata = new Map(list.map((a) => [a.iata.toUpperCase(), a]));

export function getAirportByIata(code: string | undefined | null): AirportOption | undefined {
  if (!code?.trim()) return undefined;
  return byIata.get(code.trim().toUpperCase());
}

export function formatAirportLabel(
  code: string | undefined | null,
  apiName?: string | null
): string {
  const c = code?.trim().toUpperCase();
  if (!c) return "";
  const named = apiName?.trim();
  if (named) {
    const local = getAirportByIata(c);
    if (local) return `${named} (${c}) — ${local.city}, ${local.country}`;
    return `${named} (${c})`;
  }
  const a = getAirportByIata(c);
  if (a) return `${a.name} (${a.iata}) — ${a.city}, ${a.country}`;
  return `${c}`;
}

export function formatAirportShort(code: string | undefined | null, apiName?: string | null): string {
  const c = code?.trim().toUpperCase();
  if (!c) return "";
  const named = apiName?.trim();
  if (named) return `${named} (${c})`;
  const a = getAirportByIata(c);
  if (a) return `${a.name} (${a.iata}) · ${a.city}`;
  return c;
}

