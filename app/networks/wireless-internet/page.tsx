import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureList } from "@/components/ui/FeatureList";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Wireless internet service",
  description:
    "Wireless broadband and managed Wi-Fi hotspots from CCS Leeds for hotels, venues and public spaces - secure guest access, captive portals and UK support.",
};

export default function WirelessInternetPage() {
  return (
    <>
      <PageHero
        subtitle="Wireless"
        title="Wireless internet services with commercial outcomes"
        description="CCS Leeds designs operator-grade Wi-Fi that keeps guests online while protecting your core network. We integrate with your existing broadband or provision new tails when required."
        cta={{ label: "Hotspot design", href: "/support#contact" }}
        secondaryCta={{ label: "Venue Wi-Fi details", href: "/broadband/wifi" }}
      />

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-slate-600 leading-relaxed mb-6">
            From large campuses to neighbourhood cafes we scale wireless designs to throughput expectations, captive portal journeys and roaming policies. Monetisation dashboards are available when sponsors or advertisers underpin the rollout.
          </p>
          <FeatureList
            features={[
              "High throughput fibre tails where available",
              "Secure segmentation from corporate VLANs",
              "Reliable, monitored service desks",
              "Cost-effective phased deployment",
              "Optional reseller models for captive venues",
            ]}
          />
        </div>
      </section>

      <CTABanner />
    </>
  );
}
