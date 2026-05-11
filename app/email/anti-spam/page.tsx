import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CTABanner } from "@/components/sections/CTABanner";
import { FeatureList } from "@/components/ui/FeatureList";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Anti-Spam Services",
  description:
    "Managed anti-spam and email security services from CCS Leeds. Protect your business from spam, viruses and phishing attacks with real-time filtering and 24/7 monitoring.",
};

const services = [
  {
    id: "spam-filtering",
    title: "Spam Filtering",
    description: "Advanced multi-layered spam filtering that analyses incoming email to block unsolicited bulk mail before it reaches your inbox.",
    features: [
      "Real-time spam detection",
      "Bayesian filtering engine",
      "Reputation-based blocking",
      "Greylisting support",
      "Quarantine management portal",
      "Customisable sensitivity levels",
    ],
  },
  {
    id: "virus-scanning",
    title: "Email Virus Scanning",
    description: "Every inbound and outbound email is scanned for viruses, malware and ransomware attachments before delivery.",
    features: [
      "Inbound and outbound scanning",
      "Multiple AV engine scanning",
      "Automatic signature updates",
      "Infected email quarantine",
      "Attachment type filtering",
      "Macro virus protection",
    ],
  },
  {
    id: "phishing",
    title: "Phishing & Fraud Protection",
    description: "Protect your staff from phishing attacks, CEO fraud and business email compromise with intelligent link and domain analysis.",
    features: [
      "Phishing URL detection",
      "Domain spoofing protection",
      "SPF, DKIM and DMARC enforcement",
      "Business email compromise detection",
      "Impersonation protection",
      "Real-time threat intelligence",
    ],
  },
  {
    id: "policy",
    title: "Email Policy Enforcement",
    description: "Define and enforce email usage policies across your organisation - including content filtering, keyword blocking and attachment rules.",
    features: [
      "Content keyword filtering",
      "Attachment type blocking",
      "Data loss prevention (DLP)",
      "User and domain-based rules",
      "Compliance archiving options",
      "Audit trail logging",
    ],
  },
];

export default function AntiSpamPage() {
  return (
    <>
      <PageHero
        subtitle="Email Security"
        title="Anti-Spam & Email Security Services"
        description="Managed email security services from CCS Leeds protect against spam, viruses and phishing attacks - keeping your inbox clean and your business data safe."
        cta={{ label: "Get Protected", href: "/support#contact" }}
        secondaryCta={{ label: "Back to Email", href: "/email" }}
      />

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {services.map((service) => (
              <Card key={service.id} hover padding="lg" className="flex flex-col">
                <div id={service.id} className="scroll-mt-24 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{service.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-5">{service.description}</p>
                  <FeatureList features={service.features} className="mb-6 flex-1" />
                  <Button href="/support#contact" variant="outline" size="sm" className="self-start">
                    Enquire Now
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          <div className="bg-slate-900 rounded-2xl p-8 md:p-12 text-white">
            <h2 className="text-2xl font-bold mb-4">Why Anti-Spam Matters</h2>
            <p className="text-slate-300 leading-relaxed mb-4">
              Managed and secure email systems ensure company information remains safe and prevents
              spam and viruses affecting daily business. CCS Leeds provide secure email security
              solutions for a range of customers, from personal email servers to large corporate
              email systems.
            </p>
            <p className="text-slate-300 leading-relaxed mb-6">
              Without effective anti-spam protection, businesses face lost productivity, security
              breaches, data theft and reputational damage. Our multi-layered approach catches
              threats before they reach your users.
            </p>
            <Button href="/support#contact" variant="primary">
              Protect Your Business Today
            </Button>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
