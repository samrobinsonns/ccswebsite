import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CTABanner } from "@/components/sections/CTABanner";
import { FeatureList } from "@/components/ui/FeatureList";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { homeBroadbandPlans } from "@/data/broadband";

export const metadata: Metadata = {
  title: "Home Broadband",
  description:
    "Cheap home broadband and high-speed internet from CCS Leeds. From £15/month with unlimited usage, static IP options and UK support.",
};

export default function HomeBroadbandPage() {
  return (
    <>
      <PageHero
        subtitle="Home broadband"
        title="Fast, reliable internet for your household"
        description="Straightforward fibre-led and DSL-inclusive packages starting from £15 a month - with static IP addresses standard on advertised plans."
        cta={{ label: "Get a quote", href: "/support#contact" }}
        secondaryCta={{ label: "Business connectivity", href: "/broadband/business" }}
      />

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Home broadband plans</h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              Services reaching up to 80Mb/s download where infrastructure allows, with free static IP addresses included on qualifying products.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {homeBroadbandPlans.map((plan) => (
              <Card key={plan.id} hover padding="lg" className="flex flex-col">
                <div id={plan.id} className="scroll-mt-24 flex flex-col flex-1">
                  <Badge variant={plan.badgeVariant} className="mb-3">
                    {plan.badge}
                  </Badge>
                  <h3 className="text-xl font-bold text-slate-900 mb-1">{plan.title}</h3>
                  <p className="text-2xl font-extrabold text-blue-600 mb-3">{plan.price}</p>
                  <p className="text-sm text-slate-500 leading-relaxed mb-5">{plan.description}</p>
                  <FeatureList features={[...plan.features]} className="mb-6 flex-1" />
                  <Button href="/support#contact" variant="primary" size="sm" className="w-full justify-center">
                    Get started
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-16 bg-white rounded-2xl border border-slate-200 p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Why choose CCS Leeds for home broadband?</h2>
                <p className="text-slate-600 leading-relaxed mb-4">
                  CCS Leeds supplies secure domestic connectivity at accessible price points nationally. Starter DSL through to faster fibre options cover single users and bandwidth-hungry families.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  Packages include fixed static IPs where advertised - invaluable for homeworkers terminating VPN tunnels or lab gear without dynamic DNS compromises.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-4">Across qualifying plans</h3>
                <FeatureList
                  features={[
                    "Free static / fixed IP addresses where contracted",
                    "Predictable throughput without aggressive shaping on eligible tariffs",
                    "UK-based customer support",
                    "Online account management",
                    "No setup fee on selected introductory offers",
                    "Flexible contract durations subject to tariff",
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
