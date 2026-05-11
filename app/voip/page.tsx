import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { CTABanner } from "@/components/sections/CTABanner";
import { Card } from "@/components/ui/Card";
import { voipHubCategories } from "@/data/voip";

export const metadata: Metadata = {
  title: "Voice Over IP (VoIP)",
  description:
    "CCS Leeds hosted VoIP, SIP trunks, hardware and tariffs. Cut call costs with Leeds-based support and provisioning.",
};

export default function VoipPage() {
  return (
    <>
      <PageHero
        subtitle="Internet phone"
        title="Reduce call costs with VoIP"
        description="Hosted cloud telephony and SIP trunks, plus hardware guidance and sample tariffs - grouped so you are not hunting through a dozen thin landing pages."
        cta={{ label: "Get a VoIP quote", href: "/support#contact" }}
        secondaryCta={{ label: "Hosted & SIP", href: "/voip/hosted" }}
        badge="Save up to 90% on calls"
      />

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {voipHubCategories.map((cat) => (
              <Link
                key={cat.href}
                href={cat.href}
                className="group block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 rounded-2xl"
              >
                <Card hover padding="lg" className="h-full flex flex-col overflow-hidden">
                  <div className={`h-1 rounded-full bg-gradient-to-r ${cat.accent} mb-5`} />
                  <h2 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-700 transition-colors">{cat.title}</h2>
                  <p className="text-sm text-slate-500 leading-relaxed flex-1">{cat.description}</p>
                  <span className="mt-5 text-sm font-semibold text-blue-600 group-hover:text-blue-800">View details →</span>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
