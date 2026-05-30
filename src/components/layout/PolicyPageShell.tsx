import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

import domesticDealsImg from "@/assets/images/P&P/LftBxDomesticFlights.jpg";
import flightDealsImg from "@/assets/images/P&P/LftBxFlightsDeals.jpg";
import intlDealsImg from "@/assets/images/P&P/LftBxInternationalFlights.jpg";
import { sidebarPromos } from "@/config/site";
import { SiteBreadcrumbs } from "@/components/layout/SiteBreadcrumbs";

const promoImages: StaticImageData[] = [
  flightDealsImg,
  domesticDealsImg,
  intlDealsImg,
];

type Breadcrumb = { label: string; href?: string };

export function PolicyPageShell({
  heroImage,
  heroAlt,
  title,
  breadcrumbs,
  children,
}: {
  heroImage: StaticImageData;
  heroAlt: string;
  title: string;
  breadcrumbs: Breadcrumb[];
  children: ReactNode;
}) {
  return (
    <>
      <div className="relative h-40 w-full overflow-hidden sm:h-52 md:h-64 lg:h-72">
        <Image
          src={heroImage}
          alt={heroAlt}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
      </div>

      <div className="mx-auto max-w-6xl px-3 py-6 sm:px-6 sm:py-8">
        <SiteBreadcrumbs
          items={[{ label: "Home", href: "/" }, ...breadcrumbs]}
          className="mb-4 hidden lg:block"
        />

        <div className="grid gap-8 lg:grid-cols-[240px_1fr] xl:grid-cols-[280px_1fr]">
          <aside className="hidden flex-col gap-4 lg:flex">
            {sidebarPromos.map((promo, i) => (
              <div
                key={promo.title}
                className="relative overflow-hidden rounded-lg border border-slate-200 shadow-sm"
              >
                <div className="relative aspect-[4/5] w-full">
                  <Image
                    src={promoImages[i] ?? flightDealsImg}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="280px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
                    <p className="text-xs font-bold leading-snug">{promo.title}</p>
                    <p className="mt-1 text-sm font-extrabold">
                      Starting from ${promo.priceFrom}
                    </p>
                    <p className="mt-1 text-[10px] leading-snug text-white/90">
                      {promo.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </aside>

          <article className="min-w-0">
            <h1 className="text-2xl font-bold text-[#e67e22] sm:text-3xl">{title}</h1>
            <div className="mt-6">{children}</div>
          </article>
        </div>
      </div>
    </>
  );
}
