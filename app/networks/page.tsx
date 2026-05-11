import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureList } from "@/components/ui/FeatureList";
import { CTABanner } from "@/components/sections/CTABanner";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Network Solutions",
  description:
    "Bespoke network services and infrastructure design for any size business. Managed firewall, CCTV, office installation and custom internet solutions from CCS Leeds.",
};

const networkServices = [
  {
    id: "firewall",
    title: "Managed Firewall Services",
    subtitle: "Protecting Your Business Network",
    description:
      "Comprehensive managed firewall solutions using industry-leading Cisco technology to keep your network secure from threats.",
    features: [
      "Cisco ASA and Firepower firewalls",
      "Intrusion Prevention System (IPS)",
      "Content security filtering",
      "Regular policy reviews",
      "24/7 monitoring and alerting",
      "Detailed reporting",
      "UK-based NOC",
    ],
  },
  {
    id: "continuity",
    title: "Business Continuity",
    subtitle: "Keep Your Business Running",
    description:
      "Robust business continuity solutions that ensure your critical services remain operational even in the event of a failure or disaster.",
    features: [
      "Failover internet connections",
      "Redundant network paths",
      "Automatic failover",
      "Disaster recovery planning",
      "Off-site data backup",
      "Recovery time objectives",
      "Regular continuity testing",
    ],
  },
  {
    id: "cctv",
    title: "CCTV IP Solutions",
    subtitle: "Secure Visual Monitoring",
    description:
      "IP-based CCTV solutions that integrate seamlessly with your existing network infrastructure, providing remote monitoring from anywhere.",
    features: [
      "IP-based camera systems",
      "Remote viewing via web/app",
      "HD and 4K options available",
      "Network Video Recorders (NVR)",
      "Secure remote access",
      "Motion detection alerts",
      "Storage and archiving",
    ],
  },
  {
    id: "office",
    title: "Office Network Installation",
    subtitle: "Professional Network Setup",
    description:
      "End-to-end office network design, installation and configuration - from structured cabling and switching to wireless access points.",
    features: [
      "Structured cabling (Cat5e/Cat6)",
      "Managed switches and routing",
      "Wireless access points",
      "VLAN configuration",
      "VoIP integration",
      "Network documentation",
      "Ongoing support packages",
    ],
  },
  {
    id: "wireless",
    title: "Wireless Internet Service",
    subtitle: "Fixed Wireless Broadband",
    description:
      "Fixed wireless internet services for businesses and premises where traditional wired connections are difficult or cost-prohibitive.",
    features: [
      "Point-to-point wireless links",
      "Fixed wireless broadband",
      "High availability",
      "Scalable bandwidth",
      "Line-of-sight and NLOS options",
      "Fast deployment",
      "Managed service available",
    ],
  },
  {
    id: "custom",
    title: "Custom Internet Solutions",
    subtitle: "Bespoke to Your Requirements",
    description:
      "Not every business fits a standard package. CCS Leeds works with you to design a completely bespoke network and connectivity solution.",
    features: [
      "Requirements analysis",
      "Bespoke design and build",
      "Managed service options",
      "Multi-site solutions",
      "Regional coverage",
      "Dedicated account management",
      "SLA-backed performance",
    ],
  },
];

export default function NetworksPage() {
  return (
    <>
      <PageHero
        subtitle="Network Solutions"
        title="Bespoke Network Infrastructure for Any Business"
        description="From managed firewalls and office installations to custom internet solutions and business continuity planning - CCS Leeds designs and manages your network."
        cta={{ label: "Discuss Your Requirements", href: "/support#contact" }}
      />

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {networkServices.map((service) => (
              <Card key={service.id} hover className="flex flex-col" padding="lg">
                <div id={service.id} className="scroll-mt-24 flex flex-col flex-1">
                  <h2 className="text-xl font-bold text-slate-900 mb-1">{service.title}</h2>
                  <p className="text-sm font-medium text-blue-600 mb-3">{service.subtitle}</p>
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
