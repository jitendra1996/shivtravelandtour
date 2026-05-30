import Image from "next/image";

import homeBanner from "@/assets/images/Home/HomeBanner.jpg";
import { FlightSearchFormShell } from "@/components/flight/FlightSearchFormShell";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[min(100svh,520px)] flex-col max-lg:-mx-0 max-lg:min-h-[min(92svh,480px)] sm:min-h-[min(88svh,580px)] md:min-h-[620px]">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <Image
          src={homeBanner}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/45 via-slate-900/25 to-slate-900/55" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-3 pb-6 pt-6 max-lg:px-3 sm:px-6 sm:pb-10 sm:pt-14 md:pb-12">
        <h1 className="max-w-4xl text-balance text-center text-xl font-bold leading-tight tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] sm:text-3xl md:text-4xl">
          Search &amp; Book Flights Ticket
        </h1>

        <div
          id="app-search"
          className="mt-4 w-full scroll-mt-[calc(3.5rem+env(safe-area-inset-top)+0.75rem)] sm:mt-8 md:mt-10 lg:scroll-mt-[calc(4rem+env(safe-area-inset-top)+0.5rem)]"
        >
          <FlightSearchFormShell variant="landing" />
        </div>
      </div>
    </section>
  );
}
