import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureList } from "@/components/ui/FeatureList";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Leeds fibre broadband",
  description:
    "Full-fibre business broadband in Leeds from CCS Leeds - local build, resilient connectivity, leased lines and symmetrical services with UK support.",
};

const leasedDeals = [
  {
    id: "100-1g",
    title: "100Mb/s upon 1Gb/s fibre",
    price: "£198",
    note: "Per month (ex. VAT, 3 yr). No in-contract price rises.",
    features: [
      "Dual carrier diverse fibre leased line",
      "Dual carrier, dual line diverse routing",
      "UK specialist support team",
      "Contracts 12 / 24 / 36 / 60 month",
      "Static IPv4 / IPv6, optional larger blocks",
      "Managed router, RJ45 1Gb copper or fibre presentation",
      "Fully uncontended",
    ],
  },
  {
    id: "1g-10g",
    title: "1Gb/s upon 10Gb/s fibre",
    price: "£248",
    note: "Per month (ex. VAT, 3 yr). No in-contract price rises.",
    features: [
      "Dual carrier diverse fibre leased line",
      "Dual carrier, dual line diverse",
      "Managed router up to 10Gb presentation options",
      "Fully uncontended",
      "Contracts 12 / 24 / 36 / 60 month",
    ],
  },
  {
    id: "5g-10g",
    title: "5Gb/s upon 10Gb/s fibre",
    price: "£438",
    note: "Per month (ex. VAT, 3 yr).",
    features: [
      "Higher bandwidth tiers for demanding sites",
      "Dual carrier resilient design",
      "Managed router options",
      "Fully uncontended",
    ],
  },
  {
    id: "10g-25g",
    title: "10Gb/s upon 25Gb/s fibre",
    price: "£542",
    note: "Per month (ex. VAT, 3 yr).",
    features: [
      "High capacity for ISP, MSP or large estates",
      "Managed router suitable for fibre handoff",
      "Fully uncontended",
    ],
  },
];

export default function LeedsFibrePage() {
  return (
    <>
      <PageHero
        subtitle="Leeds fibre"
        title="Leeds fibre broadband for business"
        description="High-speed, secure internet for Leeds businesses with a full-fibre build from CCS Leeds - local rollout, symmetrical options and leased lines backed by UK support."
        cta={{ label: "Check availability", href: "/support#contact" }}
        secondaryCta={{ label: "UK leased lines", href: "/broadband/leased-lines" }}
        badge="Yorkshire network"
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Why Leeds fibre</h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              Our Leeds fibre service uses fibre from end to end - no copper in the middle - giving
              you a connection built for streaming, conferencing, backups and cloud-first working.
            </p>
            <p className="text-slate-600 leading-relaxed mb-4">
              We are expanding across key Leeds postcodes. If your site has been left behind by larger
              providers or priced out of proper connectivity, talk to our team for bespoke options -
              broadband, ethernet or leased circuits.
            </p>
            <FeatureList
              features={[
                "Low cost super-fast packages",
                "Fastest speeds compared to copper over distance",
                "More reliable versus legacy DSL",
              ]}
            />
          </div>
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-8">
            <h3 className="text-lg font-bold text-slate-900 mb-3">Rolling out across Leeds</h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              Services are launching across the city covering key postcode areas including LS1, LS2,
              LS7, LS9, LS10, LS11, LS12, LS14 and LS15. Confirm availability for your address with
              our sales team - lead times vary by duct and premise type.
            </p>
            <Button href="/support#contact" variant="primary">
              Request a postcode check
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900">Leased line deals (published examples)</h2>
            <p className="text-slate-500 mt-2 max-w-2xl mx-auto">
              Illustrative leased line tiers from CCS Leeds Leeds fibre pages. Pricing is subject to
              survey - ask for your formal quote including term and install.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {leasedDeals.map((deal) => (
              <Card key={deal.id} hover padding="lg">
                <h3 className="text-lg font-bold text-slate-900">{deal.title}</h3>
                <p className="text-3xl font-extrabold text-blue-600 mt-2">{deal.price}</p>
                <p className="text-xs text-slate-500 mb-4">{deal.note}</p>
                <FeatureList features={deal.features} />
                <Button href="/support#contact" variant="outline" size="sm" className="mt-6">
                  Enquire now
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-xl font-bold text-slate-900 mb-3">Lease line basics</h2>
          <p className="text-slate-600 leading-relaxed">
            A leased line is symmetrical, uncontended and point-to-point. Our leased lines are
            managed proactively for availability and latency, supplied with managed router options and
            24 / 7 support from our Leeds team.
          </p>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
