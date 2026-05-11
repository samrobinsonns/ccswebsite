import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureList } from "@/components/ui/FeatureList";
import { Button } from "@/components/ui/Button";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Data hosting",
  description:
    "Application and file data hosting from CCS Leeds - resilient UK servers, backups, integrations with email and web stacks.",
};

export default function DataHostingPage() {
  return (
    <>
      <PageHero
        subtitle="Hosting"
        title="Data hosting solutions built for uptime"
        description="Keep company data reachable through resilient hosting on CCS Leeds UK infrastructure - tailored stacks for applications, replicas and restores."
      />
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 space-y-6 text-slate-700 leading-relaxed">
          <p>
            CCS Leeds delivers highly secure hosting for organisations that need customised capacity.
            Packaging can combine web front-ends with database layers, archival snapshots and scripted
            compliance exports.
          </p>
          <p>
            Growing businesses depend on dependable hosting platforms. CCS provides high-speed service
            on maintained hardware with monitoring that tracks availability plus utilisation so you scale
            before saturation.
          </p>
          <FeatureList
            features={[
              "100% uptime targets supported via redundant design where contracted",
              "24 / 7 support channels",
              "Secure email interoperability",
              "High-speed interconnects suited to transactional workloads",
              "Free onboarding assistance on qualifying plans",
              "Hosting for data, backups, internal apps and line-of-business software",
            ]}
          />
          <Button href="/support#contact" variant="primary">
            Discuss data-hosting sizing
          </Button>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
