import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureList } from "@/components/ui/FeatureList";
import { CTABanner } from "@/components/sections/CTABanner";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Web Hosting & Colocation",
  description:
    "Secure, reliable web hosting, dedicated servers, colocation and UK data centre services from CCS Leeds. SSL certificates and domain name registration available.",
};

const hostingServices = [
  {
    id: "discount",
    title: "Discount Web Hosting",
    subtitle: "Affordable Personal & Small Business Hosting",
    description:
      "Secure and reliable web hosting at bargain prices. Ideal for personal websites and small businesses that want reliability without the high cost.",
    features: [
      "Shared hosting plans",
      "Free domain with annual plans",
      "PHP, MySQL, Perl support",
      "99.9% uptime guarantee",
      "Email accounts included",
      "cPanel control panel",
      "UK data centre hosted",
    ],
  },
  {
    id: "company",
    title: "Company Website Hosting",
    subtitle: "Fully Managed Business Hosting",
    description:
      "Fully managed high-quality website hosting packages for businesses, hosted on high-security servers with a range of online services and support.",
    features: [
      "High-performance servers",
      "Managed hosting service",
      "Daily automated backups",
      "Advanced security monitoring",
      "SSL certificates included",
      "Priority support",
      "Scalable resources",
    ],
  },
  {
    id: "corporate",
    title: "Corporate Website Hosting",
    subtitle: "Enterprise-Grade Hosting",
    description:
      "Enterprise hosting solutions for large organisations requiring the highest levels of performance, security, and dedicated support.",
    features: [
      "Dedicated resources",
      "99.99% uptime SLA",
      "Enterprise-grade firewalls",
      "Load balancing available",
      "Disaster recovery options",
      "Dedicated account manager",
      "Custom SLA agreements",
    ],
  },
  {
    id: "dedicated",
    title: "Dedicated Server Solution",
    subtitle: "Your Own Physical Server",
    description:
      "Full dedicated server hardware housed in our UK data centres - no shared resources, maximum performance and complete control.",
    features: [
      "Dedicated physical hardware",
      "Choice of OS (Linux/Windows)",
      "Full root/admin access",
      "Multiple bandwidth options",
      "Remote KVM console",
      "Hardware replacement SLA",
      "UK data centre hosted",
    ],
  },
  {
    id: "colocation",
    title: "Colocation",
    subtitle: "House Your Hardware With Us",
    description:
      "Secure your own hardware in our UK data centres. Access your equipment securely from anywhere while we provide the power, cooling and connectivity.",
    features: [
      "Secure UK data centres",
      "Redundant power and cooling",
      "Multiple network carriers",
      "24/7 remote hands support",
      "CCTV and access control",
      "Flexible rack space",
      "Managed service options",
    ],
    badge: "Featured",
  },
  {
    id: "ssl",
    title: "SSL Certificates",
    subtitle: "Secure Your Website",
    description:
      "Standard and Wildcard SSL certificates to secure your website and build trust with your visitors. Fast issuance and easy installation.",
    features: [
      "Domain Validated (DV) SSL",
      "Organisation Validated (OV) SSL",
      "Extended Validation (EV) SSL",
      "Wildcard SSL certificates",
      "Multi-domain SAN certificates",
      "Simple installation support",
      "Auto-renewal available",
    ],
  },
  {
    id: "domains",
    title: "Domain Name Registration",
    subtitle: "Secure Your Online Identity",
    description:
      "Register and manage your domain names with ease. Wide range of extensions available with full DNS management.",
    features: [
      ".co.uk, .com, .net, .org",
      "New gTLDs available",
      "Full DNS management",
      "Domain privacy protection",
      "Easy transfer process",
      "Auto-renewal options",
      "Domain forwarding",
    ],
  },
  {
    id: "data-centres",
    title: "UK Data Centres",
    subtitle: "Secure, Tier-3 Facilities",
    description:
      "State-of-the-art UK data centres providing a secure, robust environment for your servers, data and critical infrastructure.",
    features: [
      "UK-based facilities",
      "Tier-3 infrastructure",
      "N+1 power redundancy",
      "Raised floor environment",
      "Fire suppression systems",
      "24/7 CCTV monitoring",
      "Carrier-neutral",
    ],
  },
];

export default function HostingPage() {
  return (
    <>
      <PageHero
        subtitle="Hosting Solutions"
        title="Secure, Reliable UK Web Hosting"
        description="From affordable shared hosting to dedicated servers and colocation - CCS Leeds provides secure, high-performance hosting services backed by UK data centres."
        cta={{ label: "View Hosting Plans", href: "#discount" }}
        secondaryCta={{ label: "Talk to Us", href: "/support#contact" }}
      />

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hostingServices.map((service) => (
              <Card key={service.id} hover className="flex flex-col" padding="lg">
                <div id={service.id} className="scroll-mt-24 flex flex-col flex-1">
                  {service.badge && (
                    <span className="inline-block text-xs font-semibold bg-blue-100 text-blue-700 px-2.5 py-0.5 rounded-full mb-3 uppercase tracking-wide">
                      {service.badge}
                    </span>
                  )}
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
