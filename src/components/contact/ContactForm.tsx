"use client";

import { useState, type FormEvent } from "react";

import { siteConfig } from "@/config/site";

const inputClass =
  "mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm transition placeholder:text-slate-400 focus:border-[#1b64a0] focus:outline-none focus:ring-2 focus:ring-[#1b64a0]/20";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        className="rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-6 text-center"
        role="status"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <p className="mt-3 text-base font-semibold text-slate-900">Message received</p>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Thank you for reaching out to {siteConfig.brandName}. Our team will respond shortly.
          For urgent travel needs, call us toll free at{" "}
          <a
            href={`tel:${siteConfig.phoneTel}`}
            className="font-semibold text-[#e67e22] hover:underline"
          >
            {siteConfig.phoneDisplay}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="font-medium text-slate-700">Full name</span>
          <input
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="John Smith"
            className={inputClass}
          />
        </label>
        <label className="block text-sm">
          <span className="font-medium text-slate-700">Phone number</span>
          <input
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="(555) 000-0000"
            className={inputClass}
          />
        </label>
      </div>
      <label className="block text-sm">
        <span className="font-medium text-slate-700">Email address</span>
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className={inputClass}
        />
      </label>
      <label className="block text-sm">
        <span className="font-medium text-slate-700">How can we help?</span>
        <textarea
          name="query"
          rows={5}
          required
          placeholder="Tell us about your trip, dates, destinations, or any questions…"
          className={`${inputClass} resize-y min-h-[120px]`}
        />
      </label>
      <button
        type="submit"
        className="w-full rounded-lg bg-[#e67e22] px-4 py-3 text-sm font-semibold text-white shadow-md shadow-[#e67e22]/25 transition hover:bg-[#d35400] focus:outline-none focus:ring-2 focus:ring-[#e67e22]/40 focus:ring-offset-2 active:scale-[0.99]"
      >
        Send message
      </button>
      <p className="text-center text-xs text-slate-500">
        By submitting, you agree we may contact you about your inquiry.
      </p>
    </form>
  );
}
