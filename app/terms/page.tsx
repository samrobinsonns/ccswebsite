import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Terms and conditions",
  description:
    "General and product-specific terms for CCS Leeds services including broadband, colocation, FTTC fibre and leased lines.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        subtitle="Legal"
        title="Terms and conditions"
        description="Below mirrors the CCS Leeds hierarchy of contractual documents. Executed agreements, quotations and onboarding packs supersede this summary."
      />

      <section className="py-16 bg-white max-w-3xl mx-auto px-4 space-y-10 text-slate-700 leading-relaxed">
        <div>
          <h2 className="text-xl font-bold text-slate-900 mb-3">General terms</h2>
          <p>
            These govern standard commercial engagements and should be read alongside quotations, SLA schedules and billing appendices executed at order time.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-900 mb-3">Broadband</h2>
          <p>
            Relates to ADSL / ADSL2+, LLU, 21CN and similar copper access products excluding FTTC (Infinity-class) constructs which possess their own addenda.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-900 mb-3">Colocation</h2>
          <p>
            Colocation, cages, racks and auxiliary data centre provisions follow the standalone colocation agreement including power metering, AB feeds and remote hands detail.
          </p>
          <Link href="/hosting/colocation" className="text-blue-600 font-semibold text-sm hover:underline">
            View colocation hub
          </Link>
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-900 mb-3">Fibre to the cabinet</h2>
          <p>
            FTTC engagements reference Openreach-aligned lead times, speed estimates and cessation charges when migrations occur mid-term.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-900 mb-3">Leased lines</h2>
          <p>
            Uncontended Ethernet and EFM services include repair intervals, alerting commitments and escalation matrices published per quote.
          </p>
          <Link href="/broadband/leased-lines" className="text-blue-600 font-semibold text-sm hover:underline">
            Leased line overview
          </Link>
        </div>
        <p className="text-sm text-slate-500">
          Need contractual PDFs or schedules? Email{" "}
          <Link href="/support#contact" className="text-blue-600 font-semibold">
            contact form
          </Link>
          .
        </p>
      </section>
    </>
  );
}
