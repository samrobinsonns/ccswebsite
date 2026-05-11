import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CTABanner } from "@/components/sections/CTABanner";
import { FeatureList } from "@/components/ui/FeatureList";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { BroadbandSectionNav } from "@/components/broadband/BroadbandSectionNav";
import { businessInternetProducts } from "@/data/broadband";

export const metadata: Metadata = {
  title: "Business Internet",
  description:
    "UK business broadband from CCS Leeds. FTTC, LLU, managed broadband and SDSL from £13.50/month - compare packages and upgrade paths.",
};

export default function BusinessBroadbandPage() {
  return (
    <>
      <PageHero
        subtitle="Business internet"
        title="High-speed connectivity tailored to access type"
        description="Corporate-grade services from £13.50 per month with speeds up to 80Mb/s on qualifying products - compare tails below, then read how FTTC and LLU behave on your postcode."
        cta={{ label: "Get a quote", href: "/support#contact" }}
        secondaryCta={{ label: "Leased lines & Ethernet", href: "/broadband/leased-lines" }}
      />

      <BroadbandSectionNav />

      <section id="overview" className="scroll-mt-28 py-12 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-slate-600 leading-relaxed space-y-4">
          <p>
            When you need business broadband rather than uncontended leased capacity, CCS Leeds aligns the product tier with your resilience targets - managed routers, optional cellular backup,
            integration with CCS voice platforms and clear upgrade paths toward fibre Ethernet where contention becomes limiting.
          </p>
          <Button href="/broadband" variant="outline" size="sm">
            All broadband categories
          </Button>
        </div>
      </section>

      <section id="plans" className="scroll-mt-28 py-14 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-10">Compare business packages</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {businessInternetProducts.map((service) => (
              <Card key={service.id} hover padding="lg" className="flex flex-col">
                <div id={service.id} className="scroll-mt-28 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{service.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-5">{service.description}</p>
                  <FeatureList features={[...service.features]} className="mb-6 flex-1" />
                  <Button href="/support#contact" variant="outline" size="sm" className="self-start">
                    Enquire now
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          <div className="bg-slate-900 rounded-2xl p-8 md:p-12 text-white">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-2xl font-bold mb-4">Taking your business online</h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  You want certainty that the service you buy stays secure and reliable - balanced with cost-effectiveness while you scale.
                  CCS Leeds bundles static addressing, predictable SLAs and UK support so your team spends less time on connectivity firefighting.
                </p>
                <p className="text-slate-300 leading-relaxed">
                  Packages start from £13.50 per month with download speeds scaling with access availability on cabinet or exchange infrastructure.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-4 text-blue-300">Across our business broadband tiers</h3>
                <FeatureList
                  features={[
                    "Static IP address as standard on qualifying tails",
                    "Business-grade SLA",
                    "UK-based technical support",
                    "Online account management",
                    "Scalable - upgrade paths into Ethernet options",
                  ]}
                  iconColor="text-blue-400"
                  className="[&_span]:text-slate-300"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="fttc" className="scroll-mt-28 py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 space-y-6 text-slate-700 leading-relaxed">
          <h2 className="text-2xl font-bold text-slate-900">FTTC explained</h2>
          <p>
            Fibre to the cabinet blends fibre backhaul with a copper last-mile to most SMEs and branches once Openreach cabinets are fibre-enabled - it delivers uplifted download performance without
            the price point of leased-line fibres.
          </p>
          <p>
            CCS Leeds aligns FTTC with your resilience posture: managed CPE, optional backup using 4G / 5G and integration with CCS voice so calls stay reachable through WAN turbulence.
          </p>
          <FeatureList
            features={[
              "Typical asymmetric packages suit SaaS-heavy users",
              "Static IPv4 / IPv6 options where contracted",
              "Business-hour or 24 / 7 support aligned to SLA",
              "Upgrade path toward Ethernet where contention caps throughput",
            ]}
          />
        </div>
      </section>

      <section id="llu" className="scroll-mt-28 py-16 bg-slate-50 border-t border-slate-100">
        <div className="max-w-3xl mx-auto px-4 space-y-6 text-slate-700 leading-relaxed">
          <h2 className="text-2xl font-bold text-slate-900">LLU explained</h2>
          <p>
            Local Loop Unbundling puts CCS-managed DSLAM capability in your exchange rather than resale-only aggregates - diagnostics, sync headroom and contention handling often outperform generic
            mass-market tails on the same copper plant.
          </p>
          <p>
            LLU still earns its place where fibre overlay is unfinished or resilient copper diversity is mandated. We vet line attenuation and coexistence before migrating loops onto our stack.
          </p>
          <FeatureList
            features={[
              "Engineering escalation direct to CCS NOC engineers where covered",
              "Optional bonded copper subject to feasibility",
              "Latency-friendly builds for SIP backhaul coupling",
              "Static IPs and routed subnets consistent with tariff",
            ]}
          />
        </div>
      </section>

      <CTABanner />
    </>
  );
}
