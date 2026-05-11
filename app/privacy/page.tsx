import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "Privacy policy for C.C.S. (Leeds) Ltd - how we handle personal information, cookies and secure communications.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero subtitle="Privacy" title="Privacy policy statement" />

      <section className="py-16 bg-white max-w-3xl mx-auto px-4 space-y-6 text-slate-700 leading-relaxed">
        <div>
          <h2 className="text-xl font-bold text-slate-900 mb-3">Privacy</h2>
          <p>
            C.C.S. (Leeds) Ltd is committed to safeguarding visitors and customers interacting with digital services. Interactive experiences should operate inside a respectful, transparent data posture.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-900 mb-3">Disclosure</h2>
          <p>
            We do not sell individual visit telemetry to unrelated third parties. Operational data gathered through forms remains limited to provisioning or supporting contracted services unless law enforcement requests dictate otherwise.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-900 mb-3">Children</h2>
          <p>
            CCS Leeds is general-audience and does not knowingly collect information from minors. Parents should supervise online activity - this site excludes adult-rated material intentionally.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-900 mb-3">Cookies and security</h2>
          <p>
            Minimal cookies assist operational dashboards. Advertising partners might set their own pixels when campaigns run - review their policies separately.
          </p>
          <p>
            Sensitive payment details should only traverse explicitly TLS-protected workflows. Transmitting confidential data insecurely remains at sender risk apart from sanctioned secure portals.
          </p>
          <p>
            Continuing to use this site implies acceptance of this policy unless you withdraw consent and cease usage. Historic policy copies remain available upon request.
          </p>
        </div>
        <p className="text-sm text-slate-500">
          Questions?{" "}
          <Link href="/support#contact" className="text-blue-600 font-semibold">
            Contact CCS Leeds
          </Link>
          .
        </p>
      </section>
    </>
  );
}
