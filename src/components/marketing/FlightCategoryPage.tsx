import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteBreadcrumbs } from "@/components/layout/SiteBreadcrumbs";
import { FlightSearchFormShell } from "@/components/flight/FlightSearchFormShell";
import { siteConfig } from "@/config/site";

export function FlightCategoryPage({
  title,
  description,
  heroImage,
  breadcrumbLabel,
}: {
  title: string;
  description: string;
  heroImage: StaticImageData;
  breadcrumbLabel: string;
}) {
  return (
    <div className="app-page min-h-screen bg-[var(--background)]">
      <SiteHeader />
      <div className="relative h-44 w-full overflow-hidden sm:h-56 md:h-64">
        <Image
          src={heroImage}
          alt=""
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-slate-900/40" />
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <h1 className="text-center text-2xl font-bold text-white drop-shadow sm:text-3xl">
            {title}
          </h1>
        </div>
      </div>
      <main className="mx-auto max-w-6xl px-3 py-6 sm:px-6 sm:py-8">
        <SiteBreadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: breadcrumbLabel },
          ]}
          className="mb-4 hidden lg:block"
        />
        <p className="text-sm leading-relaxed text-slate-700">{description}</p>
        <p className="mt-4 text-sm text-slate-700">
          Search below or call us toll free at{" "}
          <a
            href={`tel:${siteConfig.phoneTel}`}
            className="font-bold text-[#e67e22] hover:underline"
          >
            {siteConfig.phoneDisplay}
          </a>{" "}
          for unpublished fares and assistance.
        </p>
        <div className="mt-8" id="search">
          <FlightSearchFormShell variant="landing" />
        </div>
        <p className="mt-6 text-center text-sm">
          <Link href="/flights" className="font-semibold text-[#1b64a0] hover:underline">
            View all flight results →
          </Link>
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
