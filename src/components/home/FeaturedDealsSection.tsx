import Image from "next/image";
import { siteConfig } from "@/config/site";
import deal0 from "@/assets/images/Home/Brussels.jpg";
import deal1 from "@/assets/images/Home/Chicago.jpg";
import deal2 from "@/assets/images/Home/Florida.jpg";
import deal3 from "@/assets/images/Home/New-York-City.jpg";
import deal4 from "@/assets/images/Home/Orlando.jpg";
import deal5 from "@/assets/images/Home/back-to-top.png";

const deals = [
  { label: "Brussels", img: deal0 },
  { label: "Chicago", img: deal1 },
  { label: "Florida", img: deal2 },
  { label: "New York City", img: deal3 },
  { label: "Orlando", img: deal4 },
  { label: "back to top", img: deal5 },
];

export function FeaturedDealsSection() {
  if (deals.length === 0) return null;
  return (
    <section id="featured-deals" className="scroll-mt-[calc(3.5rem+env(safe-area-inset-top))] bg-[var(--background)] lg:scroll-mt-0">
      <div className="mx-auto max-w-6xl px-3 py-8 sm:px-6 sm:py-14">
        <div className="text-center">
          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">Best Deals on Flight Tickets</h2>
          <p className="mx-auto mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
            Select the best deals with {siteConfig.brandName}. Save more on airfare with affordable fares and 24/7 customer support.
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {deals.map((d) => (
            <div key={d.label} className="app-section-card group relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm active:scale-[0.99]">
              <div className="relative aspect-[16/9]">
                <Image src={d.img} alt={d.label} fill className="object-cover transition duration-300 group-hover:scale-[1.03]" sizes="(max-width: 1024px) 100vw, 33vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                <div className="absolute bottom-3 left-3 rounded-md bg-white/95 px-2.5 py-1 text-xs font-semibold text-slate-900">{d.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
