import privacyHero from "@/assets/images/P&P/Privacy.jpg";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/home/SiteFooter";
import { PolicyPageShell } from "@/components/layout/PolicyPageShell";
import { privacyContent } from "@/data/policy-content";

export default function PrivacyPolicyPage() {
  return (
    <div className="app-page min-h-screen bg-[var(--background)]">
      <SiteHeader />
      <main>
        <PolicyPageShell
          heroImage={privacyHero}
          heroAlt="Privacy Policy"
          title={privacyContent.title}
          breadcrumbs={[{ label: "Privacy & Policy" }]}
        >
          <div className="space-y-6 text-sm leading-relaxed text-slate-700">
            {privacyContent.sections.map((section) => (
              <div key={section.title ?? section.paragraphs?.[0]?.slice(0, 30)}>
                {section.title ? (
                  <h2 className="text-base font-bold text-slate-900">{section.title}</h2>
                ) : null}
                {section.paragraphs?.map((p) => (
                  <p key={p.slice(0, 40)} className={section.title ? "mt-2" : ""}>
                    {p}
                  </p>
                ))}
                {section.list ? (
                  <ol className="mt-2 list-decimal space-y-1 pl-5">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ol>
                ) : null}
              </div>
            ))}
          </div>
        </PolicyPageShell>
      </main>
      <SiteFooter />
    </div>
  );
}
