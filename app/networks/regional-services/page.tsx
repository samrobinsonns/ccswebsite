import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CTABanner } from "@/components/sections/CTABanner";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Regional network services",
  description:
    "UK regional leased line and connectivity coverage from CCS Leeds - speak with our advisers for rollout timelines in your postcode.",
};

export default function RegionalServicesPage() {
  return (
    <>
      <PageHero
        subtitle="UK coverage"
        title="Nationwide backbone, regional delivery pods"
        description="Explore local delivery options backed by CCS Leeds resilient core architecture. Advisors map products to your SLA, redundancy and budget envelopes."
      />

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 space-y-4 text-slate-600 leading-relaxed">
          <p>
            The historic CCS Leeds site included an interactive map for regional lookups. Until we recreate that tooling here, submit your postcode via the enquiry form so our planners confirm route diversity, tail provider and ETA.
          </p>
          <p>
            Typical builds include ethernet tail assessment, leased line quotations, Fibre-to-the-premises validation and optional SD-WAN overlays connecting branch estates.
          </p>
          <div className="flex flex-wrap gap-3 pt-4">
            <Link
              href="/broadband/leased-lines"
              className="text-blue-600 font-semibold hover:underline"
            >
              Leased line hub
            </Link>
            <Link href="/support#contact" className="text-blue-600 font-semibold hover:underline">
              Speak to planners
            </Link>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
