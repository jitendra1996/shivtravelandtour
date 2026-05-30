import Image from "next/image";
import Link from "next/link";

import brandMark from "@/assets/images/Home/Logo.png";
import { headerNav, siteConfig } from "@/config/site";

function PhoneIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.86.3 1.7.54 2.5a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.58-1.11a2 2 0 0 1 2.11-.45c.8.24 1.64.42 2.5.54A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 hidden border-b border-slate-200/70 bg-white/95 backdrop-blur-md supports-[backdrop-filter]:bg-white/90 lg:block">
      <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center gap-2 px-3 py-2 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center">
          <Image
            src={brandMark}
            alt={siteConfig.brandName}
            width={180}
            height={48}
            priority
            className="h-10 w-auto object-contain sm:h-12"
          />
        </Link>

        <nav className="mx-auto hidden flex-wrap items-center justify-center gap-x-3 gap-y-1 xl:flex">
          {headerNav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="whitespace-nowrap text-xs font-semibold text-slate-800 transition hover:text-[#e67e22]"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <a
          href={`tel:${siteConfig.phoneTel}`}
          className="ml-auto inline-flex shrink-0 flex-col items-end text-right"
          aria-label={`Call toll free ${siteConfig.phoneDisplay}`}
        >
          <span className="text-lg font-extrabold text-[#e67e22] tabular-nums">
            {siteConfig.phoneDisplay}
          </span>
          <span className="text-[11px] font-semibold text-slate-700">
            {siteConfig.phoneLabel}
          </span>
        </a>
      </div>
    </header>
  );
}
