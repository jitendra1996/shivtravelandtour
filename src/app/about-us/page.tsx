import aboutHero from "@/assets/images/About/About.jpg";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/home/SiteFooter";
import { PolicyPageShell } from "@/components/layout/PolicyPageShell";
import { aboutUsContent } from "@/data/policy-content";

export default function AboutUsPage() {
  return (
    <div className="app-page min-h-screen bg-[var(--background)]">
      <SiteHeader />
      <main>
        <PolicyPageShell
          heroImage={aboutHero}
          heroAlt="About Shiv Travel And Tour"
          title={aboutUsContent.title}
          breadcrumbs={[{ label: "About Us" }]}
        >
          <div className="space-y-4 text-sm leading-relaxed text-slate-700">
            {aboutUsContent.paragraphs.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
        </PolicyPageShell>
      </main>
      <SiteFooter />
    </div>
  );
}
