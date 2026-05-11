import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureList } from "@/components/ui/FeatureList";
import { Button } from "@/components/ui/Button";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Business continuity",
  description:
    "Business continuity consulting, disaster recovery and resilient workspace options from CCS Leeds - secure backups, failover planning and Leeds support.",
};

const benefits = [
  "Fully equipped continuity offices ready if your site fails",
  "Call-off servers staged for failover",
  "Ongoing continuity programme management",
  "Bespoke runbooks reflecting your priorities",
  "Secure data replication and immutable backups where required",
];

export default function BusinessContinuityPage() {
  return (
    <>
      <PageHero
        subtitle="Networks"
        title="Business continuity that keeps revenue moving"
        description="Structured continuity planning from CCS Leeds covering workspace failover, replicated infrastructure and regular testing so outages do not turn into days offline."
        cta={{ label: "Plan a review", href: "/support#contact" }}
      />

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Consulting-led approach</h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              Many organisations historically treated continuity as paperwork only. CCS Leeds designs continuity solutions that engineers can rehearse quickly, aligning technology and process with your insurers and governance teams.
            </p>
            <p className="text-slate-600 leading-relaxed mb-4">
              We maintain fully equipped failover locations and reusable server builds so switching traffic or restoring workloads is executable, not hypothetical.
            </p>
            <Button href="/networks/custom-internet" variant="outline">
              Explore custom solutions
            </Button>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
            <h3 className="font-bold text-lg mb-4">Included focus areas</h3>
            <FeatureList features={benefits} />
            <Button href="/support#contact" variant="primary" className="mt-8 w-full justify-center">
              Talk continuity
            </Button>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
