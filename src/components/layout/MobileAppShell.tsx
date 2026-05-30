"use client";

import { MobileAppChrome } from "@/components/layout/MobileAppChrome";

/**
 * Mobile + tablet app chrome (top bar + tab bar) with safe-area insets.
 * Desktop site header/layout unchanged at lg (1024px)+.
 */
export function MobileAppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-0 w-full min-w-0 flex-1 flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-[max(0.75rem,env(safe-area-inset-top))] focus:z-[200] focus:rounded-xl focus:bg-blue-900 focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>
      <div
        id="main-content"
        tabIndex={-1}
        className="flex min-h-0 min-w-0 flex-1 flex-col outline-none max-lg:pt-[calc(3.5rem+env(safe-area-inset-top))] max-lg:pb-[calc(4.25rem+env(safe-area-inset-bottom))] lg:pb-0 lg:pt-0"
      >
        {children}
      </div>
      <MobileAppChrome />
    </div>
  );
}
