import { siteConfig } from "@/config/site";

export function SeoContentSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-3 py-10 sm:px-6 sm:py-14">
        <h2 className="text-lg font-bold text-slate-900 sm:text-xl">Book Cheap Flight Tickets with {siteConfig.brandName}</h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-700">
          {siteConfig.brandName} is a reliable travel management company, offering domestic and international flight deals. Our team is available 24/7 to assist you with your travel queries.
        </p>
        <h3 className="mt-7 text-base font-bold text-slate-900">Why book with {siteConfig.brandName}?</h3>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
          <li>Easy booking: effortless online search and booking.</li>
          <li>Low-cost price: find flight tickets at reasonable costs.</li>
          <li>Amazing deals: save more on your next flight.</li>
          <li>24/7 assistance: support from our professional team.</li>
        </ul>
      </div>
    </section>
  );
}
