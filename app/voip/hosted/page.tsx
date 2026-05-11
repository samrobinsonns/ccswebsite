import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CTABanner } from "@/components/sections/CTABanner";
import { FeatureList } from "@/components/ui/FeatureList";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Hosted VoIP & SIP trunks",
  description:
    "CCS Leeds hosted cloud telephony for home and business, plus SIP trunks to replace ISDN - pricing and migration support from our Leeds team.",
};

const voipPlans = [
  {
    id: "home-user",
    title: "Home user VoIP",
    description: "Low cost residential VoIP for home users who want to reduce their phone bills without sacrificing call quality.",
    features: [
      "Keep your existing number",
      "Free calls between CCS users",
      "Low per-minute call rates",
      "Compatible VoIP adapters",
      "HD voice quality",
      "Emergency services (999) supported",
    ],
  },
  {
    id: "small-business",
    title: "Small business VoIP",
    description: "A hosted cloud phone system for small businesses - no expensive on-site PBX hardware, just plug in and go.",
    features: [
      "Hosted cloud PBX",
      "Up to 20 extensions",
      "Auto-attendant / IVR",
      "Voicemail to email",
      "Hunt groups",
      "Web-based management portal",
    ],
  },
  {
    id: "corporate",
    title: "Corporate VoIP network",
    description: "Bespoke VoIP networks for large corporations - fully managed, multi-site, integrated with your existing infrastructure.",
    features: [
      "Unlimited extensions",
      "Multi-site telephony",
      "CRM integration options",
      "Call centre functionality",
      "Call recording",
      "Dedicated account manager",
    ],
  },
];

export default function HostedAndSipPage() {
  return (
    <>
      <PageHero
        subtitle="VoIP calling"
        title="Hosted VoIP & SIP trunks"
        description="Hosted cloud telephony plus SIP trunking to retain your PBX while cutting circuit costs - one place to compare both options."
        cta={{ label: "Get a quote", href: "/support#contact" }}
        secondaryCta={{ label: "Go to SIP trunks section", href: "#sip-trunks" }}
        badge="Save up to 90% on calls"
      />

      <section className="bg-blue-600 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-white">
            {[
              { value: "90%", label: "Cost reduction" },
              { value: "24/7", label: "Support" },
              { value: "HD", label: "Voice quality" },
              { value: "UK", label: "Based NOC" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl font-extrabold">{stat.value}</div>
                <div className="text-blue-200 text-sm font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="sr-only">Hosted VoIP tiers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {voipPlans.map((plan) => (
              <Card key={plan.id} hover padding="lg" className="flex flex-col">
                <div id={plan.id} className="scroll-mt-24 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{plan.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-5">{plan.description}</p>
                  <FeatureList features={plan.features} className="mb-6 flex-1" />
                  <Button href="/support#contact" variant="primary" size="sm" className="w-full justify-center">
                    Get a quote
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-8 md:p-12 mb-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">What is hosted VoIP?</h2>
                <p className="text-slate-600 leading-relaxed mb-4">
                  Internet phone services via VoIP are an ideal telecommunications solution for any size business, providing low cost
                  call rates on worldwide calls and reliable connectivity without needing to pay excess charges for phone line rental.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  With a hosted VoIP system, your phone system lives in the cloud - maintained and managed by CCS Leeds. There&apos;s no
                  expensive on-site PBX hardware to buy or maintain, and you can add or remove users instantly.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-4">VoIP benefits</h3>
                <FeatureList
                  features={[
                    "Low cost calls - save up to 90%",
                    "24/7 support available",
                    "Secure, encrypted phone networks",
                    "Latest telephony technology",
                    "Scale up or down instantly",
                    "No on-site PBX hardware needed",
                    "Access via VoIP portal online",
                  ]}
                />
              </div>
            </div>
          </div>

          <div id="sip-trunks" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">SIP trunks</h2>
            <p className="text-slate-600 mb-10 max-w-3xl leading-relaxed">
              Replace costly ISDN lines with SIP trunks. Keep your existing phone system and benefit from scalable channels - ideal when
              the hosted PBX path is not the right fit overnight.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            <div className="bg-white rounded-2xl border border-slate-200 p-8">
              <h3 className="text-xl font-bold text-slate-900 mb-4">SIP trunk features</h3>
              <FeatureList
                features={[
                  "ISDN replacement - same numbers, lower cost",
                  "Concurrent call channels",
                  "Number porting supported",
                  "UK and international DDIs",
                  "Flexible channel scaling",
                  "CLI presentation control",
                  "Disaster divert options",
                  "Compatible with most IP PBX systems",
                  "Works with Asterisk, 3CX, Cisco CUCM",
                  "Low per-minute call rates",
                  "No long-term contract required",
                  "24/7 UK-based support",
                ]}
                className="mb-6"
              />
              <Button href="/support#contact" variant="primary" className="w-full justify-center">
                Get a SIP quote
              </Button>
            </div>

            <div className="space-y-6">
              <div className="bg-slate-900 rounded-2xl p-8 text-white">
                <h3 className="text-xl font-bold mb-3">Why switch to SIP trunks?</h3>
                <p className="text-slate-300 leading-relaxed mb-4">
                  ISDN lines are being phased out across the UK. SIP trunks provide the same functionality at a fraction of the cost, and with
                  far greater flexibility - scale channels up or down as your business demands change.
                </p>
                <FeatureList
                  features={[
                    "Significantly lower line rental",
                    "Cheaper call rates",
                    "Instant channel scaling",
                    "No physical infrastructure",
                  ]}
                  iconColor="text-blue-400"
                  className="[&_span]:text-slate-300"
                />
              </div>

              <div className="bg-blue-50 rounded-2xl border border-blue-100 p-8">
                <h3 className="text-xl font-bold text-slate-900 mb-3">ISDN switch-off</h3>
                <p className="text-slate-600 leading-relaxed mb-4">
                  BT Openreach is switching off the ISDN and PSTN network. All businesses will need to move to IP-based telephony. CCS
                  Leeds can help you migrate smoothly with minimal disruption, keeping your existing numbers and PBX system where possible.
                </p>
                <Button href="/support#contact" variant="primary">
                  Plan your migration
                </Button>
              </div>
            </div>
          </div>

          <p className="text-center">
            <Button href="/voip/hardware" variant="outline">
              VoIP hardware & sample tariffs →
            </Button>
          </p>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
