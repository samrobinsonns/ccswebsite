import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureList } from "@/components/ui/FeatureList";
import { Button } from "@/components/ui/Button";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Custom internet solutions",
  description:
    "Bespoke network services from CCS Leeds - combine broadband, hosting, continuity, CCTV and consultancy without paying for cookie-cutter bundles you cannot use.",
};

const pillar = [
  "Broadband, bonded DSL and symmetrical fibre",
  "Leased lines, EFM / Ethernet first mile alternatives",
  "Data hosting, backup hygiene and ransomware controls",
  "Web hosting plus cloud interconnect",
  "Email, anti-spam and compliance tooling",
  "IP telephony, CCTV analytics and WAN optimisation",
];

export default function CustomInternetPage() {
  return (
    <>
      <PageHero
        subtitle="Consulting"
        title="Solutions tailored to reality, not a price list"
        description="Tell us how your teams work and we blueprint networks, telecoms and cloud adjacencies that behave as one cohesive system."
        cta={{ label: "Book an architect slot", href: "/support#contact" }}
      />

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Composable building blocks</h2>
            <FeatureList features={pillar} />
            <Button href="/networks" variant="outline" className="mt-6">
              Browse network catalogue
            </Button>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
            <p className="text-slate-600 leading-relaxed mb-4">
              Whether you operate hotels needing wireless revenue, Universities needing academic segmentation, or ISPs sourcing upstream - CCS Leeds assembles interoperable stacks with regular optimisation reviews baked in.
            </p>
            <ul className="text-sm text-slate-700 space-y-2 list-disc pl-5">
              <li>Quarterly optimisation workshops</li>
              <li>Named technical sponsor</li>
              <li>Integration with CCS monitoring fabric</li>
            </ul>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
