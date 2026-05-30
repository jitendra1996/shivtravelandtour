import type { FareDetails } from "@/types/fare";

export function parseDurationToMinutes(raw: string | undefined): number {
  if (!raw) return 0;
  const h = raw.match(/(\d+)\s*h/i);
  const m = raw.match(/(\d+)\s*m/i);
  return (h ? parseInt(h[1], 10) : 0) * 60 + (m ? parseInt(m[1], 10) : 0);
}

export function departureMinutesFromMidnight(time: string | undefined): number {
  if (!time) return 0;
  const [h, min] = time.split(":").map((x) => parseInt(x, 10));
  if (Number.isNaN(h)) return 0;
  return h * 60 + (Number.isNaN(min) ? 0 : min);
}

export function getAirlinesFromFlight(f: FareDetails): string[] {
  const codes = new Set<string>();
  for (const seg of f.outboundTrip ?? []) {
    if (seg.airline) codes.add(seg.airline);
  }
  for (const seg of f.inboundTrip ?? []) {
    if (seg.airline) codes.add(seg.airline);
  }
  if (f.platingCarrier) codes.add(f.platingCarrier);
  return [...codes];
}

export function getStopBucket(f: FareDetails): "nonstop" | "1" | "2plus" {
  const stops = f.outboundTripDetails?.totalNumberOfStops ?? 0;
  if (stops <= 0) return "nonstop";
  if (stops === 1) return "1";
  return "2plus";
}
