import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";

const faqs = [
  {
    q: "How do I report a fault?",
    a: "Raise a ticket from the support section or call our Leeds helpdesk on +44 (0113) 294 66 99. Please have your account reference and any diagnostics (ping tests, traceroute) ready.",
  },
  {
    q: "Do you offer static IP addresses?",
    a: "Yes. Many broadband and fibre services include static IPv4. We can also provide IPv6 and larger IP blocks for business and hosting customers where required.",
  },
  {
    q: "What is the difference between broadband and a leased line?",
    a: "Broadband is typically a shared access product with asymmetric speeds. A leased line delivers dedicated, symmetrical bandwidth with strict SLAs and uncontended performance for critical applications.",
  },
  {
    q: "Can you help with ISDN switch-off and SIP trunks?",
    a: "Yes. We provide SIP trunks and VoIP services compatible with many PBX platforms, and can advise on migration timelines and number porting.",
  },
  {
    q: "Where are your data centres?",
    a: "Our services are delivered from UK facilities with resilient power, diverse carrier connectivity and manned security. Ask for a technical summary if you need it for compliance or vendor assessment.",
  },
  {
    q: "How do I order colocation or rack space?",
    a: "Contact us with your rack unit count, power requirement in amps, and bandwidth needs. We offer packages from 1U through to full racks with remote hands options.",
  },
];

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about CCS Leeds broadband, hosting, VoIP and support.",
};

export default function SupportFaqPage() {
  return (
    <>
      <PageHero
        subtitle="Support"
        title="Frequently asked questions"
        description="Quick answers about connectivity, hosting and telephony at CCS Leeds. For anything specific to your account, contact our Leeds team."
        cta={{ label: "Contact us", href: "/support#contact" }}
        secondaryCta={{ label: "Create a ticket", href: "/support#ticket" }}
      />
      <section className="py-16 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          {faqs.map((item) => (
            <div key={item.q} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900 mb-2">{item.q}</h2>
              <p className="text-slate-600 leading-relaxed">{item.a}</p>
            </div>
          ))}
          <p className="text-sm text-slate-500 pt-4">
            Did not find what you need? See our{" "}
            <Link href="/support/tutorials" className="text-blue-600 font-semibold hover:underline">
              tutorials
            </Link>{" "}
            or{" "}
            <Link href="/support#contact" className="text-blue-600 font-semibold hover:underline">
              get in touch
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
