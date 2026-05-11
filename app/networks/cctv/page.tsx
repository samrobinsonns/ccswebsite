import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureList } from "@/components/ui/FeatureList";
import { Button } from "@/components/ui/Button";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "CCTV IP",
  description:
    "CCTV IP surveillance, motion detection alarms and networked video installations from CCS Leeds - integrate with LAN, WAN and remote monitoring portals.",
};

const advantages = [
  "Real-time surveillance from browser or viewer apps",
  "Motion detection plus advanced alerting",
  "Integrates cleanly with existing ethernet infrastructure",
  "Automatic archiving to secure remote repositories",
  "Multiple cameras with centralised DVR / NVR",
  "Hybrid migration from legacy analogue estates",
];

const locations = [
  "Finance, retail chains, car parks, public entrances",
  "Data halls, meet-me rooms and access-controlled suites",
  "Warehouses, production lines and logistics docks",
  "Private residences and marine craft through remote monitoring",
];

export default function CctvIpPage() {
  return (
    <>
      <PageHero
        subtitle="CCTV IP"
        title="Modern IP surveillance engineered for resilience"
        description="Harness IP CCTV to monitor properties over your secure network rather than brittle coax infrastructures. CCS Leeds advises on transport, bandwidth, GDPR registration and alerting paths."
        cta={{ label: "Scope a design", href: "/support#contact" }}
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Benefits overview</h2>
            <FeatureList features={advantages} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Where IP CCTV excels</h2>
            <FeatureList features={locations} iconColor="text-emerald-500" />
            <div className="mt-8 bg-blue-50 border border-blue-100 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 mb-2">ICO registration guidance</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                When recordings are routinely viewed outside incident response you may need ICO registration - CCS Leeds can steer you toward compliant signage, retention schedules and DPIA artefacts.
              </p>
              <Button href="/support#contact" variant="primary" size="sm" className="mt-4">
                Discuss compliance pack
              </Button>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
