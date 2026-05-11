import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureList } from "@/components/ui/FeatureList";
import { Button } from "@/components/ui/Button";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Managed Exchange hosting",
  description:
    "Hosted Microsoft Exchange solutions from CCS Leeds - Outlook everywhere, Outlook Web Access, handset sync and UK-resident mailbox storage.",
};

export default function ManagedExchangePage() {
  return (
    <>
      <PageHero
        subtitle="Email"
        title="Corporate mailboxes without running your own cluster"
        description="Dedicated Exchange footprints give enterprises OWA plus rich Outlook integrations while CCS maintains patching, datastore health and failover testing."
      />

      <section className="py-16 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <p className="text-slate-600 leading-relaxed mb-6">
              Access mail, calendars, contacts and tasks from browsers or native apps. Offline cache behaves predictably thanks to CCS tuned retention policies balancing UX with storage economics.
            </p>
            <FeatureList
              features={[
                "BlackBerry legacy integration supported historically",
                "Windows Mobile ActiveSync compatible",
                "Centralised journaling for regulated industries",
              ]}
            />
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
            <p className="text-slate-700 leading-relaxed mb-4">
              Managed Exchange Hosting stores company data centrally - Outlook synchronises when online and caches politely when offline removing the DIY mailbox forwarding nightmares.
            </p>
            <Button href="/support#contact" variant="primary" className="w-full justify-center mt-6">
              Request migration plan
            </Button>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
