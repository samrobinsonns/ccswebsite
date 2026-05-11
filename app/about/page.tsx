import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "About CCS Leeds",
  description:
    "Since 1998 CCS Leeds has delivered UK connectivity, hosting, VoIP and colocation from Leeds with reinvestment in resilient infrastructure and human support.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        subtitle="About"
        title="UK internet partners since 1998"
        description="C.C.S. (Leeds) Ltd helps organisations establish and scale their internet presence with local expertise, national reach and continuous technology reinvestment."
      />

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 space-y-6 text-slate-700 leading-relaxed">
          <p>
            Our UK data centre footprint features resilient power, physical security, environmental controls and diverse connectivity. The network is meshed with multiple backbone carriers to avoid single points of failure.
          </p>
          <p>
            Success is driven by long-tenured engineers and support staff who understand both legacy telephony and modern cloud adjacencies. We meet customers at their comfort level, from CLI-only operators to teams living inside Kubernetes.
          </p>
          <p>
            We believe in affordable solutions, transparent reinvestment and collaborative roadmaps. Our goal is to keep pace with internet evolution while remaining approachable for Yorkshire businesses and national brands alike.
          </p>
          <p>
            Service highlights include leased lines and Ethernet-first-mile, resilient hosting, reseller programmes, bespoke VoIP and colocation cages built to stringent mechanical and electrical specs.
          </p>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
