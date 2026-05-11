import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Customers",
  description:
    "Organisations trusting CCS Leeds for leased lines, DSL, hosting and security workloads across the UK.",
};

export default function CustomersPage() {
  return (
    <>
      <PageHero
        subtitle="Customers"
        title="Trusted by innovators across sectors"
        description="We keep commercial logos intentionally light on the public site due to confidentiality, but engagements span SMEs, MSPs and national brands requiring SLA-backed workloads."
      />

      <section className="py-16 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 text-slate-700 leading-relaxed space-y-4">
          <p>
            CCS Leeds supplies best-in-class leased lines, DSL, hosting bundles and ancillary security services customised to workload criticality rather than SKU count.
          </p>
          <p>
            If you need anonymised testimonial collateral or regulated sector references subject to NDAs, coordinate with account management during procurement.
          </p>
          <div className="pt-6 flex flex-wrap gap-3">
            <Link href="/about" className="text-blue-600 font-semibold hover:underline">
              Read about CCS Leeds
            </Link>
            <Link href="/support#contact" className="text-blue-600 font-semibold hover:underline">
              Discuss your rollout
            </Link>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
