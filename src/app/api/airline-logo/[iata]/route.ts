import { NextResponse } from "next/server";
import {
  getAirlineImageBase,
  resolveAirlineLogoFileCode,
} from "@/lib/airline-logo";

const PLACEHOLDER_SVG = `<?xml version="1.0" encoding="UTF-8"?><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#94a3b8"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>`;

function placeholderResponse() {
  return new NextResponse(PLACEHOLDER_SVG, {
    status: 200,
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=60",
    },
  });
}

/**
 * Proxies `{AIRLINE_IMAGE_URL}/{IATA}.png` so the browser always gets a successful image response
 * (real PNG or SVG placeholder). Avoids broken logos when the CDN 404s or env is server-only.
 */
export async function GET(
  _req: Request,
  ctx: { params: Promise<{ iata: string }> }
) {
  const { iata: rawParam } = await ctx.params;
  const raw = rawParam?.replace(/\.png$/i, "").replace(/[^a-zA-Z0-9]/g, "") ?? "";
  const code = resolveAirlineLogoFileCode(raw || undefined);
  const base = getAirlineImageBase();

  if (!code || !base) {
    return placeholderResponse();
  }

  const upstream = `${base}/${code}.png`;
  try {
    const res = await fetch(upstream, {
      next: { revalidate: 86_400 },
      signal: AbortSignal.timeout(12_000),
    });
    if (res.ok) {
      const buf = new Uint8Array(await res.arrayBuffer());
      const contentType = res.headers.get("content-type") || "image/png";
      return new NextResponse(buf, {
        status: 200,
        headers: {
          "Content-Type": contentType,
          "Cache-Control": "public, max-age=86400, s-maxage=86400",
        },
      });
    }
  } catch {
    /* upstream down / timeout */
  }

  return placeholderResponse();
}
