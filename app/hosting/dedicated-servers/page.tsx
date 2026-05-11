import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureList } from "@/components/ui/FeatureList";
import { Button } from "@/components/ui/Button";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Dedicated servers",
  description:
    "Managed dedicated servers and secure dedicated hosting from CCS Leeds - predictable performance, RAID options, resilient UK data halls and Leeds support.",
};

export default function DedicatedServersPage() {
  return (
    <>
      <PageHero
        subtitle="Hosting"
        title="Bare-metal performance without noisy neighbours"
        description="Dedicated hosts give large apps predictable CPU, memory and IO. CCS Leeds provisions managed hardware in UK facilities with remote hands, monitoring and optional backup layers."
        cta={{ label: "Server consultation", href: "/support#contact" }}
        secondaryCta={{ label: "Colocation options", href: "/hosting/colocation" }}
      />

      <section className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-slate-600 leading-relaxed mb-6">
            As online demand grows, dedicated hosting remains the gold standard for latency-sensitive databases, compliance workloads and multi-tenant SaaS control planes. We pair hardware with hardened network edge services and proactive monitoring.
          </p>
          <FeatureList
            features={[
              "Single-tenant compute for consistent performance",
              "Choice of Linux or Windows images",
              "Managed firewall and DDoS scrubbing pairings available",
              "High-speed uplinks into CCS core",
              "Optional off-site replication to second UK site",
              "24/7 hardware replacement SLAs where contracted",
            ]}
          />
          <Button href="/support#contact" variant="primary" className="mt-8">
            Request dedicated host quote
          </Button>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
