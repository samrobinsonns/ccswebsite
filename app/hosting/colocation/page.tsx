import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CTABanner } from "@/components/sections/CTABanner";
import { FeatureList } from "@/components/ui/FeatureList";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Colocation Hosting",
  description:
    "CCS Leeds colocation hosting - house your servers in our UK data centres with 99.99% SLA, N+1 power, quad-carrier diverse fibre and 24/7 remote hands support.",
};

const plans = [
  {
    id: "beginner",
    title: "Beginner Colocation",
    price: "£50.00",
    period: "per month (excl. VAT)",
    highlight: false,
    features: [
      "1U Rack space",
      "0.5 Amps power",
      "Unlimited 100Mb/s bandwidth",
      "Fully Resilient of London",
      "15 minutes remote hands",
      "1 x Gig Switch port",
      "1 IP Address",
      "Free setup, 24/7 Access",
      "Monthly contract",
    ],
  },
  {
    id: "small-business",
    title: "Small Business Colocation",
    price: "£60.00",
    period: "per month (excl. VAT)",
    highlight: false,
    features: [
      "Up to 2U Rack space",
      "0.5 Amps power",
      "Unlimited 100Mb/s bandwidth",
      "Fully Diverse of London",
      "30 minutes remote hands",
      "1 or 2 x Gig switch ports",
      "1 IP Address",
      "Free setup, 24/7 Access",
      "Monthly contract",
    ],
  },
  {
    id: "power",
    title: "Power Colocation",
    price: "£85.00",
    period: "per month (excl. VAT)",
    highlight: true,
    features: [
      "Up to 2U Rack space",
      "1 Amp power",
      "Unlimited 100Mb/s bandwidth",
      "Fully Diverse of London",
      "30 minutes remote hands",
      "1 or 2 x Gig switch port",
      "1 IP Address",
      "Free setup, 24/7 Access",
      "Monthly contract",
    ],
  },
  {
    id: "quarter-rack",
    title: "Quarter Rack Colocation",
    price: "£220.00",
    period: "per month (excl. VAT)",
    highlight: false,
    features: [
      "Quarter Rack (11U)",
      "Dedicated/lockable quarter rack",
      "2 Amps power",
      "30 minutes remote hands/month",
      "1 Gig cable presentation port",
      "1 or 8 IPv4 Addresses",
      "Optional Unmanaged PDU included",
      "Free setup, 24/7 Access",
      "Monthly contract",
    ],
  },
  {
    id: "half-rack",
    title: "Half Rack Colocation",
    price: "£395.00",
    period: "per month (excl. VAT)",
    highlight: false,
    features: [
      "Half Rack (22U)",
      "Dedicated/lockable Half Rack",
      "4 Amps power",
      "45 minutes remote hands/month",
      "1 Gig cable presentation port",
      "1 or 8 IPv4 Addresses",
      "Unmanaged PDU included",
      "Free setup, 24/7 Access",
      "Monthly contract",
    ],
  },
  {
    id: "full-rack",
    title: "Full Rack Colocation",
    price: "£680.00",
    period: "per month (excl. VAT)",
    highlight: false,
    features: [
      "Full 42U Rack",
      "8 Amps power",
      "Twin Resilient A+B Power Feeds",
      "60 minutes remote hands/month",
      "1 Managed Top of Rack Gigabit Switch",
      "1, 8, or 16 x IPv4 Addresses",
      "Dual (A+B) Unmanaged PDUs",
      "Free setup, 24/7 Access",
      "Monthly contract",
    ],
  },
];

export default function ColocationPage() {
  return (
    <>
      <PageHero
        subtitle="Colocation Hosting"
        title="Protect Your Data with UK Colocation"
        description="CCS Leeds co-location hosting enables companies to house their internet servers in our state-of-the-art UK data centres, providing higher levels of security and disaster protection."
        cta={{ label: "Get a Colo Quote", href: "/support#contact" }}
        secondaryCta={{ label: "View Data Centres", href: "/hosting#data-centres" }}
      />

      {/* Pricing grid */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Colocation Packages</h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              All packages include free setup, 24/7 access and monthly contracts. Additional power,
              bandwidth and IP addresses are available on request.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {plans.map((plan) => (
              <div
                key={plan.id}
                id={plan.id}
                className={`rounded-xl border p-6 flex flex-col scroll-mt-24 ${
                  plan.highlight
                    ? "bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-200"
                    : "bg-white border-slate-200 shadow-sm hover:shadow-md transition-shadow"
                }`}
              >
                <h3 className={`text-lg font-bold mb-1 ${plan.highlight ? "text-white" : "text-slate-900"}`}>
                  {plan.title}
                </h3>
                <div className={`text-3xl font-extrabold mb-0.5 ${plan.highlight ? "text-white" : "text-blue-600"}`}>
                  {plan.price}
                </div>
                <p className={`text-xs mb-5 ${plan.highlight ? "text-blue-200" : "text-slate-400"}`}>
                  {plan.period}
                </p>
                <FeatureList
                  features={plan.features}
                  className="flex-1 mb-6"
                  iconColor={plan.highlight ? "text-blue-200" : "text-blue-500"}
                />
                <Button
                  href="/support#contact"
                  variant={plan.highlight ? "outline" : "primary"}
                  size="sm"
                  className={`w-full justify-center ${plan.highlight ? "text-white border-white/40 hover:bg-white/10" : ""}`}
                >
                  Get Started
                </Button>
              </div>
            ))}
          </div>

          {/* Data centre details */}
          <div className="bg-slate-900 rounded-2xl p-8 md:p-12 text-white">
            <h2 className="text-2xl font-bold mb-6">World-Class Data Centre Infrastructure</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-bold text-blue-300 mb-3">Power & Resilience</h3>
                <FeatureList
                  features={[
                    "N+1 UPS systems at 99.6% efficiency",
                    "N+1 on-site generators with 3 days fuel",
                    "N+1 eco-cooling system",
                    "A+B dual power feeds per rack",
                    "99.99% IP Transit SLA (money-backed)",
                    "Quad-carrier diverse fibre (Virgin, BT, CityFibre, Vodafone)",
                  ]}
                  iconColor="text-blue-400"
                  className="[&_span]:text-slate-300"
                />
              </div>
              <div>
                <h3 className="font-bold text-blue-300 mb-3">Security & Connectivity</h3>
                <FeatureList
                  features={[
                    "Manned reception desks 24/7",
                    "IP CCTV throughout facility",
                    "Swipe card access control",
                    "Locked racks and suites",
                    "Motorway-standard impact barriers",
                    "200Gb London ring with NTT, Sprint, Hurricane Electric, Cogent",
                  ]}
                  iconColor="text-blue-400"
                  className="[&_span]:text-slate-300"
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
