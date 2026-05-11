import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";

const topics = [
  {
    title: "Broadband and DNS",
    items: [
      "Testing packet loss between your LAN and CCS core using traceroute utilities",
      "Updating reverse DNS pointers for statically assigned IPv4 space",
      "Planning cutovers from legacy DSL to ethernet without dropping VPN tunnels",
    ],
  },
  {
    title: "Hosting Control Panel tasks",
    items: [
      "Issuing CSR files and installing renewed TLS certificates on shared hosting",
      "Creating subdomain records and validating propagation",
      "Scheduling maintenance windows via the customer portal announcements tool",
    ],
  },
  {
    title: "VoIP onboarding",
    items: [
      "Provisioning SIP endpoints on ATA hardware with factory reset baselines",
      "Mapping hunt groups onto hosted PBX queues with wrap-up timers",
      "Diagnosing SIP ALG interference on downstream firewalls",
    ],
  },
  {
    title: "Operational hygiene",
    items: [
      "Backup verification drills for VPS and mailbox exports",
      "Patch cadence coordination with CCS maintenance notifications",
      "Ticket attachment best practices for faster RCA",
    ],
  },
];

export const metadata: Metadata = {
  title: "Tutorials",
  description:
    "How-to guides and operational tutorials for CCS Leeds broadband, hosting and VoIP services. Request bespoke documentation from support.",
};

export default function SupportTutorialsPage() {
  return (
    <>
      <PageHero
        subtitle="Support"
        title="Tutorials & how-to guides"
        description="Practical onboarding notes distilled from CCS engineering playbooks. For customer-specific diagrams or runbooks, open a ticket and reference your circuit IDs."
      />
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {topics.map((topic) => (
            <div key={topic.title}>
              <h2 className="text-xl font-bold text-slate-900 mb-4">{topic.title}</h2>
              <ul className="space-y-3 text-slate-700 list-disc pl-6">
                {topic.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
          <p className="text-sm text-slate-500 pt-4 border-t border-slate-200">
            Need a formal PDF or Zoom walkthrough?{" "}
            <Link href="/support#contact" className="text-blue-600 font-semibold hover:underline">
              Contact CCS Leeds
            </Link>{" "}
            or browse the{" "}
            <Link href="/support/faq" className="text-blue-600 font-semibold hover:underline">
              FAQ
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
