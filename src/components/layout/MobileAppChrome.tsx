"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import brandMark from "@/assets/images/Home/Logo.png";
import { siteConfig } from "@/config/site";

const HEADER_H = "3.5rem";
const SUPPORT_TEL = siteConfig.phoneTel;

type TabItem = {
  href: string;
  label: string;
  match: (path: string) => boolean;
  icon: (active: boolean) => ReactNode;
};

function IconHome({ active }: { active: boolean }) {
  const c = active ? "text-blue-800" : "text-slate-500";
  return (
    <svg className={`h-6 w-6 ${c}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V9.5z" strokeLinejoin="round" />
    </svg>
  );
}

function IconPlane({ active }: { active: boolean }) {
  const c = active ? "text-blue-800" : "text-slate-500";
  return (
    <svg className={`h-6 w-6 ${c}`} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
    </svg>
  );
}

function IconTicket({ active }: { active: boolean }) {
  const c = active ? "text-blue-800" : "text-slate-500";
  return (
    <svg className={`h-6 w-6 ${c}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v2z" />
      <path d="M13 5v14" />
    </svg>
  );
}

function IconPhone({ active }: { active: boolean }) {
  const c = active ? "text-blue-800" : "text-slate-500";
  return (
    <svg className={`h-6 w-6 ${c}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.86.3 1.7.54 2.5a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.58-1.11a2 2 0 0 1 2.11-.45c.8.24 1.64.42 2.5.54A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

const TABS: TabItem[] = [
  {
    href: "/",
    label: "Home",
    match: (p) => p === "/",
    icon: (a) => <IconHome active={a} />,
  },
  {
    href: "/flights",
    label: "Flights",
    match: (p) => p.startsWith("/flights"),
    icon: (a) => <IconPlane active={a} />,
  },
  {
    href: "/book",
    label: "Book",
    match: (p) => p.startsWith("/book"),
    icon: (a) => <IconTicket active={a} />,
  },
];

function pageTitle(path: string): string {
  if (path === "/") return siteConfig.brandName;
  if (path.startsWith("/flights")) return "Flights";
  if (path.startsWith("/book")) return "Booking";
  if (path.startsWith("/about-us")) return "About Us";
  if (path.startsWith("/contact")) return "Contact Us";
  if (path.startsWith("/privacy-policy")) return "Privacy & Policy";
  if (path.startsWith("/refund-policy")) return "Refund Policy";
  if (path.startsWith("/terms-and-conditions")) return "Terms & Conditions";
  if (path.startsWith("/last-minute-flights")) return "Last Minute Flights";
  if (path.startsWith("/business-class-flights")) return "Business Class";
  if (path.startsWith("/first-class-flights")) return "First Class";
  if (path.startsWith("/flights-change")) return "Flights Change";
  return siteConfig.brandName;
}

export function MobileAppChrome() {
  const pathname = usePathname() ?? "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const showBack = pathname !== "/";
  const backHref = pathname.startsWith("/book")
    ? "/flights"
    : pathname.startsWith("/flights")
      ? "/"
      : "/";

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen, closeMenu]);

  useEffect(() => {
    if (!menuOpen) return;
    const onPointer = (e: MouseEvent | TouchEvent) => {
      const t = e.target as Node;
      if (menuRef.current && !menuRef.current.contains(t)) closeMenu();
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("touchstart", onPointer, { passive: true });
    return () => document.removeEventListener("mousedown", onPointer);
  }, [menuOpen, closeMenu]);

  useEffect(() => {
    closeMenu();
  }, [pathname, closeMenu]);

  return (
    <>
      <header
        className="fixed left-0 right-0 top-0 z-[60] flex flex-col bg-white/95 shadow-md shadow-slate-900/10 backdrop-blur-lg supports-[backdrop-filter]:bg-white/88 lg:hidden"
        style={{ paddingTop: "env(safe-area-inset-top)" }}
        role="banner"
        aria-label="App"
      >
        <div
          className="flex h-14 min-h-[3.5rem] items-center gap-2 border-b border-slate-200/90 px-2"
          style={{ height: HEADER_H }}
        >
          <div className="flex w-11 shrink-0 justify-start">
            {showBack ? (
              <Link
                href={backHref}
                className="touch-manipulation flex h-11 w-11 items-center justify-center rounded-xl text-blue-800 active:bg-blue-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                aria-label="Go back"
              >
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            ) : (
              <span className="w-11" aria-hidden />
            )}
          </div>

          <div className="flex min-w-0 flex-1 items-center justify-center px-1">
            {pathname === "/" ? (
              <Link href="/" className="flex max-w-full items-center justify-center" aria-label={`${siteConfig.brandName} home`}>
                <Image
                  src={brandMark}
                  alt={siteConfig.brandName}
                  width={160}
                  height={40}
                  className="h-9 w-auto max-w-[min(100%,10rem)] object-contain"
                  priority
                />
              </Link>
            ) : (
              <p className="truncate text-center text-base font-semibold tracking-tight text-slate-900">
                {pageTitle(pathname)}
              </p>
            )}
          </div>

          <div className="relative flex w-11 shrink-0 justify-end" ref={menuRef}>
            {pathname === "/" ? (
              <>
                <button
                  type="button"
                  className="touch-manipulation flex h-11 w-11 items-center justify-center rounded-xl text-blue-900 active:bg-blue-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                  aria-expanded={menuOpen}
                  aria-haspopup="true"
                  aria-controls="mobile-app-menu"
                  onClick={() => setMenuOpen((v) => !v)}
                >
                  <span className="sr-only">Menu</span>
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                    <circle cx="12" cy="6" r="1.5" fill="currentColor" stroke="none" />
                    <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
                    <circle cx="12" cy="18" r="1.5" fill="currentColor" stroke="none" />
                  </svg>
                </button>
                {menuOpen ? (
                  <div
                    id="mobile-app-menu"
                    role="menu"
                    className="absolute right-0 top-full z-[70] mt-1 w-56 overflow-hidden rounded-2xl border border-slate-200/90 bg-white py-1 shadow-xl shadow-slate-900/15 ring-1 ring-slate-900/5"
                  >
                    <Link href="/#app-search" role="menuitem" className="block px-4 py-3 text-sm font-medium text-slate-800 active:bg-blue-50" onClick={closeMenu}>
                      Search flights
                    </Link>
                    <Link href="/about-us" role="menuitem" className="block px-4 py-3 text-sm font-medium text-slate-800 active:bg-blue-50" onClick={closeMenu}>
                      About us
                    </Link>
                    <Link href="/contact" role="menuitem" className="block px-4 py-3 text-sm font-medium text-slate-800 active:bg-blue-50" onClick={closeMenu}>
                      Contact
                    </Link>
                  </div>
                ) : null}
              </>
            ) : (
              <a
                href={`tel:${SUPPORT_TEL}`}
                className="touch-manipulation flex h-11 w-11 items-center justify-center rounded-xl text-blue-800 active:bg-blue-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                aria-label="Call support"
              >
                <IconPhone active={false} />
              </a>
            )}
          </div>
        </div>
      </header>

      <nav
        className="fixed bottom-0 left-0 right-0 z-[60] flex border-t border-slate-200/90 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-lg supports-[backdrop-filter]:bg-white/92 lg:hidden"
        aria-label="Main navigation"
      >
        <div className="mx-auto flex w-full max-w-2xl items-stretch justify-around px-2 pt-1">
          {TABS.map((tab) => {
            const active = tab.match(pathname);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`touch-manipulation flex min-h-[3.25rem] min-w-[4.5rem] flex-1 flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-semibold transition active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 sm:min-w-[5rem] sm:text-[11px] ${
                  active ? "text-blue-800" : "text-slate-500"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {tab.icon(active)}
                <span>{tab.label}</span>
              </Link>
            );
          })}
          <a
            href={`tel:${SUPPORT_TEL}`}
            className="touch-manipulation flex min-h-[3.25rem] min-w-[4.5rem] flex-1 flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-semibold text-slate-500 transition active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 sm:min-w-[5rem] sm:text-[11px]"
            aria-label="Call 24/7 support"
          >
            <IconPhone active={false} />
            <span>Call</span>
          </a>
        </div>
      </nav>
    </>
  );
}
