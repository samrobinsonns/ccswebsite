import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CTABanner } from "@/components/sections/CTABanner";
import { FeatureList } from "@/components/ui/FeatureList";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "UK Leased Lines",
  description:
    "CCS Leeds are a high quality UK leased line provider. Secure, resilient and high-speed dedicated internet lines for businesses. Free 15-minute consultation available.",
};

const leasedLineTypes = [
  {
    id: "ethernet",
    title: "Ethernet Leased Lines",
    description:
      "Pure Ethernet leased lines delivering symmetric, uncontended bandwidth directly to your premises over fibre infrastructure.",
    features: [
      "Speeds from 10Mb/s to 10Gb/s",
      "Symmetric upload and download",
      "Uncontended - dedicated bandwidth",
      "99.99% SLA available",
      "Diverse fibre routing",
      "Fast provisioning",
    ],
  },
  {
    id: "efm",
    title: "EFM - Ethernet First Mile",
    description:
      "Ethernet First Mile bonds multiple copper pairs to deliver leased-line-grade connectivity at a lower cost than full fibre.",
    features: [
      "Symmetric speeds up to 35Mb/s",
      "Bonded copper pairs",
      "Business SLA included",
      "Shorter lead times",
      "Cost-effective alternative",
      "Ideal for remote locations",
    ],
  },
  {
    id: "mpls",
    title: "MPLS / Multi-Site Leased Lines",
    description:
      "Connect multiple offices securely with a managed MPLS private network, providing QoS-enabled routing between sites.",
    features: [
      "Multi-site private network",
      "Quality of Service (QoS)",
      "Prioritise voice and video",
      "Scalable to any number of sites",
      "Managed service available",
      "Central internet breakout",
    ],
  },
  {
    id: "metro-ethernet",
    title: "Metro Ethernet Service",
    description:
      "High-speed metro Ethernet connecting sites within a city or region at gigabit speeds, ideal for organisations with multiple local offices.",
    features: [
      "Gigabit metro connectivity",
      "Low latency links",
      "Scalable bandwidth",
      "Ideal for campus environments",
      "Point-to-point or multipoint",
      "Fully managed options",
    ],
  },
  {
    id: "vpn",
    title: "VPN Solutions",
    description:
      "Secure site-to-site and remote access VPN solutions built on top of your leased line, providing encrypted connectivity for your workforce.",
    features: [
      "IPSec and SSL VPN",
      "Site-to-site VPN",
      "Remote access VPN",
      "Cisco-based hardware",
      "Multi-factor authentication",
      "24/7 managed monitoring",
    ],
  },
];

const benefits = [
  "24x7 support to support your business model",
  "Super fast access with low latency connection",
  "High upload and download speeds",
  "Uncontended Internet Access",
  "Up to 100% Service Level Agreement (SLA)",
  "IP Addresses as required",
  "Resilient and diverse routing options",
  "Free 15-minute consultation with a technical expert",
];

export default function LeasedLinesPage() {
  return (
    <>
      <PageHero
        subtitle="UK Leased Lines"
        title="Resilient, High-Speed & Secure Business Internet"
        description="CCS Leeds are a high quality UK leased line provider, offering secure and reliable dedicated internet lines for businesses requiring fast and continuous online connectivity."
        cta={{ label: "Free 15-Min Consultation", href: "/support#contact" }}
        secondaryCta={{ label: "Business internet", href: "/broadband/business" }}
        badge="Free consultation available"
      />

      {/* Benefits bar */}
      <section className="bg-blue-600 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "100%", sublabel: "SLA Available" },
              { label: "24/7", sublabel: "UK Support" },
              { label: "10Gb/s", sublabel: "Max Speeds" },
              { label: "Free", sublabel: "Consultation" },
            ].map((stat) => (
              <div key={stat.label} className="text-center text-white">
                <div className="text-3xl font-extrabold">{stat.label}</div>
                <div className="text-blue-200 text-sm font-medium">{stat.sublabel}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Leased Line Benefits</h2>
                <p className="text-slate-500 text-sm leading-relaxed mb-6">
                  A reliable connection to the internet, which is both secure and offers high speed
                  connectivity, is vital in today&apos;s online marketplace. CCS Leeds provide high
                  quality leased lines ensuring fast and ongoing internet connectivity.
                </p>
                <FeatureList features={benefits} className="mb-6" />
                <Button href="/support#contact" variant="primary" className="w-full justify-center">
                  Book Free Consultation
                </Button>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-6">
              {leasedLineTypes.map((type) => (
                <Card key={type.id} hover padding="lg">
                  <div id={type.id} className="scroll-mt-24 flex flex-col flex-1">
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{type.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed mb-4">{type.description}</p>
                    <FeatureList features={type.features} className="mb-4" />
                    <Button href="/support#contact" variant="outline" size="sm">
                      Enquire Now
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-8 md:p-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Free 15 Minute Consultation</h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              Call us now to speak to one of our experts who are here to advise and help you choose
              the right kind of internet lines to meet your requirements. Our technical advisers are
              not sales people - they really do have the expertise and knowledge to match your
              business need to the right product.
            </p>
            <p className="text-slate-600 leading-relaxed mb-6">
              CCS Leeds benefit from quadruple carrier fibre delivered directly to Telehouse East
              and North via physically diverse ducts, providing a fully resilient and diverse network
              with 99.99% availability SLAs.
            </p>
            <Button href="/support#contact" variant="primary" size="lg">
              Get in Touch Today
            </Button>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
