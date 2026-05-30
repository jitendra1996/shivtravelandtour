import type { NextConfig } from "next";

/** Expose airline CDN base to the browser (matches pkfareAPI `AIRLINE_IMAGE_URL` if unset). */
const airlineImageBase =
  process.env.NEXT_PUBLIC_AIRLINE_IMAGE_URL?.trim() ||
  process.env.AIRLINE_IMAGE_URL?.trim() ||
  "";

const nextConfig: NextConfig = {
  // Only inject when set so an empty build-time value does not override .env.local.
  ...(airlineImageBase
    ? { env: { NEXT_PUBLIC_AIRLINE_IMAGE_URL: airlineImageBase } }
    : {}),
};

export default nextConfig;
