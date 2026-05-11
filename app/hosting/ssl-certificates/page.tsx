import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureList } from "@/components/ui/FeatureList";
import { Button } from "@/components/ui/Button";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "SSL certificates",
  description:
    "SSL and TLS certificates from CCS Leeds - DV, OV, EV and wildcard options with installation assistance for shared hosting, dedicated servers and load balancers.",
};

export default function SslCertificatesPage() {
  return (
    <>
      <PageHero
        subtitle="Security"
        title="Encrypt every hop between customer and origin"
        description="Modern browsers expect TLS everywhere. CCS Leeds supplies certificates matched to your validation needs, automates renewals where possible and assists with chain-of-trust issues."
      />

      <section className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FeatureList
            features={[
              "Domain-validated certs for brochure sites",
              "Organisation and extended validation tiers for finance",
              "Wildcard and SAN certificates covering multiple hostnames",
              "Managed installation on IIS, nginx or Apache stacks",
              "Integration with CDN and WAF partners",
              "Quarterly audits of expiry dashboards",
            ]}
          />
          <Button href="/support#contact" variant="outline" className="mt-8">
            Request certificate bundle
          </Button>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
