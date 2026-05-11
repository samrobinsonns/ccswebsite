import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureList } from "@/components/ui/FeatureList";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Venue Wi-Fi",
  description:
    "Business and guest Wi-Fi for pubs, restaurants and venues from CCS Leeds. Segregated networks, Wi-Fi 6 routers, optional 4G / 5G backup and Leeds helpdesk support.",
};

const packages = [
  {
    title: "Value Wi-Fi service",
    price: "£40",
    subtitle: "Per month excluding VAT",
    bullets: ["Single Wi-Fi network", "Includes broadband line or fibre subject to availability", "Wi-Fi 6 router"],
  },
  {
    title: "Comprehensive Wi-Fi",
    price: "£50",
    subtitle: "Per month excluding VAT",
    bullets: [
      "Multiple segregated Wi-Fi SSIDs including guest",
      "Includes broadband line or fibre",
      "Optional 4G / 5G backup for resilience",
      "Professional Wi-Fi 6 router with optional extenders",
    ],
  },
];

export default function VenueWifiPage() {
  return (
    <>
      <PageHero
        subtitle="Venue Wi-Fi"
        title="Guest Wi-Fi that meets hospitality expectations"
        description="Visitors expect dependable free connectivity. CCS Leeds designs segmented networks so tills, card machines and back-office stays private while guest traffic sits on isolated SSIDs."
        cta={{ label: "Wi-Fi survey", href: "/support#contact" }}
        secondaryCta={{ label: "Broadband overview", href: "/broadband" }}
      />

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Benefits for hospitality</h2>
              <FeatureList
                features={[
                  "Extended customer dwell time",
                  "Happier guests and repeat visits",
                  "Secure separation for PoS versus guest traffic",
                  "Static IPv4 / IPv6 and router apps with alerting",
                  "Leeds-based helpdesk support and named managers",
                  "Optional resilient backup paths",
                ]}
              />
            </div>
            <div className="bg-blue-600 text-white rounded-2xl p-6">
              <h3 className="font-bold text-lg mb-2">Key benefits</h3>
              <ul className="text-sm space-y-2 text-blue-100 leading-relaxed list-disc pl-4">
                <li>Separate networks for staff, systems and guests</li>
                <li>Proactive monitoring and reporting</li>
                <li>Next business day repair or replacement on supported packages</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <Card padding="lg">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Value Wi-Fi</h3>
              <p className="text-slate-600 text-sm mb-4">
                Counter-top or wall mounted router supplying secure wired links for CCTV, alarms and PoS alongside a managed Wi-Fi network.
              </p>
              <FeatureList features={["Static IPs", "Customer router app", "Optional VoIP uplift"]} />
            </Card>
            <Card padding="lg">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Venue-wide guest Wi-Fi</h3>
              <p className="text-slate-600 text-sm mb-4">
                High-grade router segregating operational traffic from branded visitor Wi-Fi, with analytics where required.
              </p>
              <FeatureList features={["Optional 4G / 5G backup", "Extenders where needed", "Online utilisation reporting"]} />
            </Card>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center">Guest Wi-Fi packages</h2>
          <p className="text-center text-slate-500 mb-10 max-w-2xl mx-auto">
            Example tariff points - broadband and Wi-Fi bundles are quoted with a twelve month minimum on published deals.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {packages.map((pkg) => (
              <Card key={pkg.title} hover padding="lg" className="flex flex-col">
                <div className="flex flex-col flex-1">
                  <h3 className="text-lg font-bold text-slate-900">{pkg.title}</h3>
                  <div className="text-4xl font-extrabold text-blue-600 my-3">{pkg.price}</div>
                  <p className="text-xs text-slate-500 mb-4">{pkg.subtitle}</p>
                  <FeatureList features={pkg.bullets} className="flex-1" />
                  <Button href="/support#contact" variant="primary" className="mt-6 w-full justify-center">
                    Get quote
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Custom Wi-Fi estates</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            For multi-floor hospitality, arenas or multitenant landlords we complete site surveys, structured cabling installs and resilient switching before lighting high-capacity WLAN.
          </p>
          <Button href="/support#contact" variant="outline">
            Book a venue survey
          </Button>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
