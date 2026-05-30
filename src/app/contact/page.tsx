import Image from "next/image";
import Link from "next/link";

import contactHero from "@/assets/images/Contact/Contact.jpg";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteBreadcrumbs } from "@/components/layout/SiteBreadcrumbs";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactInfoCard } from "@/components/contact/ContactInfoCard";
import { siteConfig } from "@/config/site";

function IconPhone() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.36 11.36 0 003.56.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.36 11.36 0 00.57 3.56 1 1 0 01-.24 1.01l-2.2 2.22z" />
    </svg>
  );
}

function IconMail() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
    </svg>
  );
}

function IconMapPin() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
    </svg>
  );
}

function IconClock() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" strokeLinecap="round" />
    </svg>
  );
}

export default function ContactPage() {
  return (
    <div className="app-page min-h-screen bg-[var(--background)]">
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src={contactHero}
              alt=""
              fill
              priority
              className="object-cover object-center"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0c2742]/92 via-[#0c2742]/75 to-[#0c2742]/50" />
          </div>
          <div className="relative mx-auto max-w-6xl px-3 py-14 sm:px-6 sm:py-20">
            <SiteBreadcrumbs
              items={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
              tone="light"
              className="mb-6"
            />
            <p className="text-xs font-semibold uppercase tracking-widest text-[#e67e22]">
              Get in touch
            </p>
            <h1 className="mt-2 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
              Contact Us
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              Our travel specialists are available around the clock to help with bookings,
              changes, and unpublished fares.
            </p>
            <a
              href={`tel:${siteConfig.phoneTel}`}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#e67e22] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-black/20 transition hover:bg-[#d35400]"
            >
              <IconPhone />
              Call {siteConfig.phoneDisplay}
            </a>
          </div>
        </section>

        {/* Main content */}
        <section className="mx-auto max-w-6xl px-3 py-10 sm:px-6 sm:py-14">
          <div className="grid gap-8 lg:grid-cols-5 lg:gap-10">
            {/* Contact details */}
            <div className="space-y-4 lg:col-span-2">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Contact information</h2>
                <p className="mt-1 text-sm text-slate-600">
                  Reach us by phone, email, or visit our office in New Jersey.
                </p>
              </div>

              <ContactInfoCard
                icon={<IconPhone />}
                title="Toll-free phone"
                action={
                  <a
                    href={`tel:${siteConfig.phoneTel}`}
                    className="inline-flex text-sm font-semibold text-[#e67e22] hover:underline"
                  >
                    Call now →
                  </a>
                }
              >
                <a
                  href={`tel:${siteConfig.phoneTel}`}
                  className="font-semibold text-slate-900 hover:text-[#1b64a0]"
                >
                  {siteConfig.phoneDisplay}
                </a>
                <p className="mt-0.5 text-xs text-slate-500">{siteConfig.phoneLabel}</p>
              </ContactInfoCard>

              <ContactInfoCard icon={<IconMail />} title="Email">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="break-all font-medium text-[#1b64a0] hover:underline"
                >
                  {siteConfig.email}
                </a>
              </ContactInfoCard>

              <ContactInfoCard
                icon={<IconMapPin />}
                title="Office address"
                action={
                  <a
                    href={siteConfig.address.mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex text-sm font-semibold text-[#1b64a0] hover:underline"
                  >
                    Get directions →
                  </a>
                }
              >
                {siteConfig.address.line}
              </ContactInfoCard>

              <ContactInfoCard icon={<IconClock />} title="Availability">
                <p>24 hours a day, 7 days a week</p>
                <p className="mt-1 text-xs text-slate-500">
                  Including holidays — speak with a live travel agent anytime.
                </p>
              </ContactInfoCard>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-lg shadow-slate-200/50 sm:p-8">
                <div className="border-b border-slate-100 pb-5">
                  <h2 className="text-xl font-bold text-slate-900">Send us a message</h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Fill out the form below and we&apos;ll get back to you as soon as possible.
                  </p>
                </div>
                <div className="mt-6">
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="mt-12 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-lg shadow-slate-200/40">
            <div className="flex flex-col gap-1 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Find our office</h2>
                <p className="text-sm text-slate-600">{siteConfig.address.line}</p>
              </div>
              <Link
                href={siteConfig.address.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 sm:mt-0"
              >
                Open in Google Maps
              </Link>
            </div>
            <iframe
              src={siteConfig.address.mapEmbedUrl}
              title={`Map: ${siteConfig.address.line}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[300px] w-full border-0 sm:h-[380px]"
              allowFullScreen
            />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
