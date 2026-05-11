import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureList } from "@/components/ui/FeatureList";
import { Button } from "@/components/ui/Button";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Domain name registration",
  description:
    "Register and manage domains with CCS Leeds - DNS management, transfers, privacy services and pairing with hosting or email bundles.",
};

export default function DomainsPage() {
  return (
    <>
      <PageHero
        subtitle="Domains"
        title="Secure the right namespace before someone else does"
        description="Centralise renewals and DNS governance with CCS Leeds. We bundle domain services with hosting, anti-spam and certificate renewals when you want a single renewal calendar."
      />

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-slate-600 leading-relaxed mb-6">
            The legacy site referenced domain registration alongside hosting packages. Contact us for current TLD pricing, premium domain acquisition and bulk transfers from competing registrars.
          </p>
          <FeatureList
            features={[
              "UK and global TLD coverage",
              "DNSSEC capable DNS hosting",
              "WHOIS privacy where registry rules allow",
              "Transfer lock and theft protection",
              "Consolidated invoicing with hosting",
            ]}
          />
          <Button href="/support#contact" variant="primary" className="mt-8">
            Domain availability check
          </Button>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
