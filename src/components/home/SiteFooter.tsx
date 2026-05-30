import Link from "next/link";

import { footerQuickLinks, siteConfig } from "@/config/site";

function PhoneIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.36 11.36 0 003.56.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.36 11.36 0 00.57 3.56 1 1 0 01-.24 1.01l-2.2 2.22z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="text-white">
      <div className="bg-[#4a4a4a]">
        <div className="mx-auto grid max-w-6xl gap-8 px-3 py-10 sm:px-6 md:grid-cols-3">
          <div>
            <h3 className="text-sm font-bold">Quick Links:</h3>
            <ul className="mt-3 space-y-1.5">
              {footerQuickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-[#e67e22] hover:underline"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold">Our Address</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/90">
              {siteConfig.address.line}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold">Have Questions?</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href={`tel:${siteConfig.phoneTel}`}
                  className="inline-flex items-center gap-2 font-semibold text-[#e67e22] hover:underline"
                >
                  <PhoneIcon />
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 font-semibold text-[#e67e22] hover:underline"
                >
                  <MailIcon />
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="bg-[#333]">
        <div className="mx-auto max-w-6xl px-3 py-4 text-center text-xs text-white/75 sm:px-6">
          © Copyrights {new Date().getFullYear()} {siteConfig.domain}, All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
