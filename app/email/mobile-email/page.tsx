import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureList } from "@/components/ui/FeatureList";
import { Button } from "@/components/ui/Button";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Mobile email",
  description:
    "Mobile email synchronisation services from CCS Leeds - ActiveSync, secure mailbox access and roaming policies for laptops, tablets and phones.",
};

export default function MobileEmailPage() {
  return (
    <>
      <PageHero
        subtitle="Email"
        title="Mailbox parity on every handset"
        description="Hosted exchange calendars, contacts and notes stay synchronised globally through secure mobile transports - without leaving unencrypted copies on misplaced devices unintentionally."
        cta={{ label: "Device readiness review", href: "/support#contact" }}
      />

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 space-y-6 text-slate-600 leading-relaxed">
          <p>
            Mobile email pushes real-time deltas from your CCS mailbox whether you roam on LTE or tethered hotspots. Administrators can optionally enforce handset encryption, selective wipe and approved client lists through policy packs.
          </p>
          <FeatureList
            features={[
              "Push versus fetch modes tuned per workload",
              "BlackBerry-era expertise extended to ActiveSync fleets",
              "Windows Mobile PDAs historically supported alongside modern iOS/Android",
              "Integrated with CCS anti-spam edge",
            ]}
          />
          <Button href="/email/managed-exchange" variant="outline">
            Pair with Hosted Exchange
          </Button>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
