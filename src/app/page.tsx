import { SiteHeader } from "@/components/layout/SiteHeader";
import { HeroSection } from "@/components/home/HeroSection";
import { WhyBookSection } from "@/components/home/WhyBookSection";
import { TopDestinationsSection } from "@/components/home/TopDestinationsSection";
import { FlightDealsSection } from "@/components/home/FlightDealsSection";
import { DisclaimerSection } from "@/components/home/DisclaimerSection";
import { SiteFooter } from "@/components/home/SiteFooter";

export default function Home() {
  return (
    <div className="app-page min-h-screen min-w-0 bg-[var(--background)] text-slate-900">
      <SiteHeader />
      <HeroSection />
      <WhyBookSection />
      <TopDestinationsSection />
      <FlightDealsSection />
      <DisclaimerSection />
      <SiteFooter />
    </div>
  );
}
