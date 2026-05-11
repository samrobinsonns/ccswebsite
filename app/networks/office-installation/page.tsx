import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureList } from "@/components/ui/FeatureList";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Office network installation",
  description:
    "Network design and installation for property developers, managed offices and large estates from CCS Leeds - structured cabling, IP telephony, CCTV and turnkey handover.",
};

const services = [
  "Managed data communications",
  "IP telephony rollout",
  "Cable containment and patching fields",
  "Managed servers and hosting integration",
  "Email and collaboration onboarding",
  "Internet tails and failover design",
  "CCTV IP monitoring integration",
];

const estates = [
  "Student residences and campuses",
  "Managed workspaces and flex offices",
  "Residential estates with FTTP handover",
  "Retail and leisure precincts",
  "Public-sector buildings requiring PSN-aligned delivery",
];

export default function OfficeInstallationPage() {
  return (
    <>
      <PageHero
        subtitle="Networks"
        title="Networks designed once, delivered turn-key"
        description="Innovative fibre-ready infrastructure for landlords and developers. CCS Leeds designs, installs and supports multi-tenant cabling, WAN handoff and concierge telephony suites."
      />

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold mb-4">Developer partnerships</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                We partner with constructors to deliver telecommunications as a monetisable utility. Revenue sharing models help fund capital works while residents or tenants receive reliable connectivity on day one.
              </p>
              <FeatureList features={services} />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-4">Suitable property types</h2>
              <FeatureList features={estates} iconColor="text-blue-500" />
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
