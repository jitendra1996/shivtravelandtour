"use client";

import { FlightPortalProvider } from "@/context/FlightPortalContext";
import { MobileAppShell } from "@/components/layout/MobileAppShell";
import { SiteChrome } from "@/components/layout/SiteChrome";

export function Providers({ children }: { children: React.ReactNode }) {
  const apiCallSource =
    process.env.NEXT_PUBLIC_PKFARE_API_CALL_SOURCE ?? "SHIV_TRAVEL_WEB";
  return (
    <FlightPortalProvider defaultApiCallSource={apiCallSource}>
      <div className="flex min-h-full w-full min-w-0 flex-1 flex-col">
        <MobileAppShell>
          {children}
          <SiteChrome />
        </MobileAppShell>
      </div>
    </FlightPortalProvider>
  );
}

