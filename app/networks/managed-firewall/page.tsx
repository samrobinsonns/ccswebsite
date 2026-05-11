import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CTABanner } from "@/components/sections/CTABanner";
import { FeatureList } from "@/components/ui/FeatureList";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Managed Firewall Services",
  description:
    "Managed firewall services from CCS Leeds using Cisco ASA technology. Protect your network from intrusion, DDoS attacks and viruses with 24/7 monitored firewall solutions.",
};

const firewallServices = [
  {
    id: "standard",
    title: "Standard Managed Firewall",
    description:
      "Standard managed firewall services create a secure barrier between your network and outside internet users, meaning only authorised users can access your data.",
    features: [
      "Full installation and configuration",
      "Requirements assessment by qualified engineers",
      "Secure configuration backups",
      "Firewall logging and patching",
      "Technical support included",
      "Cisco ASA platform",
    ],
  },
  {
    id: "advanced",
    title: "Advanced Managed Firewall",
    description:
      "Advanced firewall services with detailed online reporting, forensic analysis of user traffic and custom protocol handling for complex network environments.",
    features: [
      "24/7/365 diagnostic logging",
      "Off-site log storage",
      "IP forensics and traffic analysis",
      "Custom protocol management",
      "Schedule-based rules",
      "Monitor dashboard access",
    ],
  },
  {
    id: "cisco-ips",
    title: "Cisco IPS (Intrusion Prevention)",
    description:
      "Cisco Intrusion Prevention Systems actively monitor and block malicious traffic in real-time, providing an additional layer of security beyond the firewall.",
    features: [
      "Real-time threat detection",
      "Automatic threat blocking",
      "Signature-based detection",
      "Anomaly-based detection",
      "Regular signature updates",
      "Detailed attack reports",
    ],
  },
  {
    id: "content-security",
    title: "Cisco Content Security",
    description:
      "Content security filtering to control web access, block malicious sites and enforce acceptable use policies across your organisation.",
    features: [
      "Web content filtering",
      "Category-based blocking",
      "Malware and phishing protection",
      "Application control",
      "User-based policies",
      "Reporting and analytics",
    ],
  },
  {
    id: "bespoke",
    title: "Bespoke Network Security",
    description:
      "Custom firewall and internet security solutions with the flexibility to fit your company - so authorised users can access information easily while confidential data remains protected.",
    features: [
      "Custom security policy design",
      "Multi-site firewall management",
      "Role-based access control",
      "VPN integration",
      "Compliance support (PCI, ISO)",
      "Dedicated security engineer",
    ],
  },
];

export default function ManagedFirewallPage() {
  return (
    <>
      <PageHero
        subtitle="Network Security"
        title="Managed Firewall Services"
        description="Firewalls and internet security from CCS Leeds provide your network with a high level of protection from unauthorised access, using industry-leading Cisco ASA technology monitored 24/7."
        cta={{ label: "Get a Security Quote", href: "/support#contact" }}
        secondaryCta={{ label: "Back to Networks", href: "/networks" }}
      />

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="bg-white rounded-2xl border border-slate-200 p-8 mb-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Cisco ASA Firewall Technology</h2>
                <p className="text-slate-600 leading-relaxed mb-4">
                  CCS Leeds use Cisco ASA (Adaptive Security Appliance) as the de-facto firewall,
                  which provides advanced application-aware firewall services with identity-based
                  access control, denial of service (DoS) attack protection, and much more - built
                  upon market-proven Cisco PIX Security Appliance technology.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  Additional anti-virus software improves internet protection from outside sources.
                  Our managed firewall services provide connections and traffic information including
                  diagnostic information logged to off-site servers 24 hours a day, 365 days a year.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-4">Firewall Benefits</h3>
                <FeatureList
                  features={[
                    "Reliable and secure network protection",
                    "24/7 support available",
                    "Anti-spam and antivirus protection",
                    "Latest security updates applied",
                    "Complex reporting and forensic analysis",
                    "Protects against DoS and DDoS attacks",
                    "Ensures business continuity",
                  ]}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {firewallServices.map((service) => (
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
        </div>
      </section>

      <CTABanner />
    </>
  );
}
