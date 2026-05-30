import refundHero from "@/assets/images/Refund/Refund.jpg";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/home/SiteFooter";
import { PolicyPageShell } from "@/components/layout/PolicyPageShell";
import { refundContent } from "@/data/policy-content";

export default function RefundPolicyPage() {
  return (
    <div className="app-page min-h-screen bg-[var(--background)]">
      <SiteHeader />
      <main>
        <PolicyPageShell
          heroImage={refundHero}
          heroAlt="Refund Policy"
          title={refundContent.title}
          breadcrumbs={[{ label: "Refund Policy" }]}
        >
          <div className="space-y-4 text-sm leading-relaxed text-slate-700">
            {refundContent.paragraphs.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
        </PolicyPageShell>
      </main>
      <SiteFooter />
    </div>
  );
}
