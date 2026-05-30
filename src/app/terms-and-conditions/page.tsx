import termsHero from "@/assets/images/Terms/Terms.jpg";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/home/SiteFooter";
import { PolicyPageShell } from "@/components/layout/PolicyPageShell";
import { termsContent } from "@/data/policy-content";

export default function TermsAndConditionsPage() {
  return (
    <div className="app-page min-h-screen bg-[var(--background)]">
      <SiteHeader />
      <main>
        <PolicyPageShell
          heroImage={termsHero}
          heroAlt="Terms and Conditions"
          title={termsContent.title}
          breadcrumbs={[{ label: "Terms & Conditions" }]}
        >
          <div className="space-y-4 text-sm leading-relaxed text-slate-700">
            <p className="font-semibold text-slate-800">{termsContent.subtitle}</p>
            {termsContent.intro.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
            <ol className="list-decimal space-y-3 pl-5">
              {termsContent.items.map((item) => (
                <li key={item.slice(0, 40)}>{item}</li>
              ))}
            </ol>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {termsContent.closing.title}
              </h2>
              <p className="mt-2">{termsContent.closing.body}</p>
            </div>
          </div>
        </PolicyPageShell>
      </main>
      <SiteFooter />
    </div>
  );
}
