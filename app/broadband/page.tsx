import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { CTABanner } from "@/components/sections/CTABanner";
import { Card } from "@/components/ui/Card";
import { broadbandHubCategories } from "@/data/broadband";

export const metadata: Metadata = {
  title: "Broadband & Leased Lines",
  description:
    "Residential and business broadband, leased lines, Leeds full fibre and venue Wi-Fi from CCS Leeds.",
};

export default function BroadbandPage() {
  return (
    <>
      <PageHero
        subtitle="Broadband & Connectivity"
        title="Internet for homes, workplaces and venues"
        description="Choose a category to compare packages and technology. Leased-line and Ethernet engineering sits alongside fibre-to-the-cabinet and resilient Wi-Fi estates."
        cta={{ label: "Get a quote", href: "/support#contact" }}
        secondaryCta={{ label: "Business connectivity", href: "/broadband/business" }}
      />

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-slate-600 max-w-2xl mb-10 leading-relaxed">
            We grouped services by how you shop for them rather than exposing every SKU as its own landing page.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {broadbandHubCategories.map((cat) => (
              <Link key={cat.href} href={cat.href} className="group block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 rounded-2xl">
                <Card hover padding="lg" className="h-full flex flex-col overflow-hidden">
                  <div className={`h-1 rounded-full bg-gradient-to-r ${cat.accent} mb-5`} />
                  <h2 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-700 transition-colors">
                    {cat.title}
                  </h2>
                  <p className="text-sm text-slate-500 leading-relaxed flex-1">{cat.description}</p>
                  <span className="mt-5 text-sm font-semibold text-blue-600 group-hover:text-blue-800">
                    View details →
                  </span>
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
