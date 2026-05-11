import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureList } from "@/components/ui/FeatureList";
import { Button } from "@/components/ui/Button";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "VoIP hardware, tariffs & emergency",
  description:
    "VoIP phones, ATAs and softphones for CCS SIP, sample call tariffs, and emergency (999) guidance for UK organisations.",
};

const sampleRates = [
  ["Destination", "Peak (UK day rate)", "Off-peak"],
  ["UK local", "£0.00075", "£0.000375"],
  ["UK national", "£0.00075", "£0.000375"],
  ["UK mobile major networks", "£0.04875", "£0.04875"],
  ["USA", "£0.00072", "£0.00072"],
  ["Ireland", "£0.00072", "£0.000615"],
];

export default function VoipHardwarePage() {
  return (
    <>
      <PageHero
        subtitle="VoIP platform"
        title="Hardware, tariffs & emergency calling"
        description="Three ways to attach endpoints, sample per-minute economics, and Ofcom-aligned emergency reachability - without jumping between separate pages."
        cta={{ label: "Order or quote", href: "/support#contact" }}
        secondaryCta={{ label: "Sample rates", href: "#tariffs" }}
      />

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 space-y-10">
          <h2 className="text-lg font-bold text-slate-900">Endpoint options</h2>
          {[
            {
              id: "ata",
              title: "Analogue terminal adaptor (ATA)",
              body: "Connect existing analogue handsets to broadband routers. With correct dial plans every call routes across CCS SIP trunks without forklift upgrades.",
            },
            {
              id: "phones",
              title: "IP telephone handset",
              body: "Purpose-built endpoints plug straight into Ethernet with programmable keys, headset ports and visual voicemail integration.",
            },
            {
              id: "softphone",
              title: "Software phones",
              body: "Soft clients are possible but call quality depends on headsets, sound cards and laptop load - we generally recommend hardware endpoints for frontline staff.",
            },
          ].map((card) => (
            <div
              id={card.id}
              key={card.title}
              className="rounded-2xl border border-slate-200 p-8 shadow-sm bg-slate-50 scroll-mt-24"
            >
              <h3 className="text-xl font-bold text-slate-900 mb-3">{card.title}</h3>
              <p className="text-slate-700 leading-relaxed">{card.body}</p>
            </div>
          ))}

          <div className="rounded-2xl border border-blue-100 bg-blue-50/80 p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-2">Featured certified endpoints</h2>
            <p className="text-slate-600 text-sm mb-6">
              Handsets verified in the CCS interoperability lab alongside vendor firmware channels. Order through accounts for pre-staging profiles.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div id="elmeg-phones" className="rounded-xl bg-white border border-slate-200 p-6 scroll-mt-24">
                <h3 className="font-bold text-slate-900 mb-2">Elmeg IP phones</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Durable Scandinavian desk phones with Busy Lamp Fields ideal for attendant consoles and front-desk workloads.
                </p>
              </div>
              <div id="ip50-phone" className="rounded-xl bg-white border border-slate-200 p-6 scroll-mt-24">
                <h3 className="font-bold text-slate-900 mb-2">IP50 VoIP handset</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Compact entry-level SIP phone for common areas where PoE simplifies cabling and QoS tagging is enforced upstream.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-3">Provisioning support</h2>
            <FeatureList
              features={[
                "SIP credentials exposed securely inside CCS customer portals",
                "UK engineering hotline validates dial plans against your PBX",
                "Recommended CPE catalogue reflects lab certification results",
              ]}
            />
            <div className="flex flex-wrap gap-4 mt-6">
              <Button href="/support#contact">Order hardware</Button>
              <Link href="#tariffs" className="text-blue-600 font-semibold text-sm self-center hover:underline">
                Review sample tariffs
              </Link>
              <Link href="#emergency" className="text-blue-600 font-semibold text-sm self-center hover:underline">
                Emergency (999) notes
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="tariffs" className="scroll-mt-24 py-16 bg-slate-50 border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Sample call tariffs</h2>
          <p className="text-slate-600 mb-8 leading-relaxed">
            SIP trunks and CCS hosted voice benefit from competitive rate decks. The table mirrors published sample entries - request the full sheet for every destination and bulk minute discounts.
          </p>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8 text-sm text-amber-950">
            Published sample data on the legacy site referenced July 2011. Treat numbers as illustrations -{" "}
            <Link href="/support#contact" className="font-semibold underline">
              contact sales
            </Link>{" "}
            for authoritative call rates, connection fees and currency treatment.
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-100 text-slate-700">
                <tr>
                  {sampleRates[0].map((h) => (
                    <th key={h} className="text-left font-semibold px-4 py-3">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sampleRates.slice(1).map((row) => (
                  <tr key={row[0]} className="border-t border-slate-100">
                    <td className="px-4 py-3 font-medium text-slate-900">{row[0]}</td>
                    <td className="px-4 py-3 text-slate-600">{row[1]}</td>
                    <td className="px-4 py-3 text-slate-600">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="mt-6 text-sm text-slate-600 space-y-2 list-disc pl-5">
            <li>Rates shown in GBP excluding VAT where applicable.</li>
            <li>Calls typically bill per second with a one pence minimum legacy note - confirm on current contract.</li>
            <li>SIP trunks can coexist with legacy PBX using ISDN gateways when required.</li>
          </ul>
        </div>
      </section>

      <section id="emergency" className="scroll-mt-24 py-16 bg-white border-t border-slate-100">
        <div className="max-w-3xl mx-auto px-4 space-y-6 text-slate-700 leading-relaxed">
          <h2 className="text-2xl font-bold text-slate-900">Emergency services on SIP</h2>
          <p>
            VoIP endpoints must advertise accurate location datasets so emergency operators can dispatch resources. CCS coordinates database
            updates whenever DDI ranges move between sites or when hybrid homeworking footprints expand.
          </p>
          <FeatureList
            features={[
              "Validation of CPS / endpoint records against Ofcom timelines",
              "Guidance mixing mobile ESN with fixed VoIP failover",
              "Testing procedures before cutover weekends",
              "Documentation pack for auditors and insurers",
            ]}
          />
          <Button href="/support#contact" variant="outline">
            Speak to engineering
          </Button>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
