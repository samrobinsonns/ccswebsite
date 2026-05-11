import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CTABanner } from "@/components/sections/CTABanner";
import { FeatureList } from "@/components/ui/FeatureList";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Webmail Hosting",
  description:
    "SmarterMail webmail hosting from CCS Leeds. Access your email, calendar, contacts and tasks from any browser or mobile device, anywhere in the world.",
};

const smartermailFeatures = [
  "Full-featured web-based email client",
  "Calendar with shared and public calendars",
  "Contacts and global address list",
  "Tasks and notes",
  "File storage and sharing",
  "Instant messaging",
  "Two-factor authentication",
  "Mobile-responsive interface",
  "ActiveSync for mobile devices",
  "IMAP and POP3 access",
  "Robust spam and virus filtering",
  "Email archiving and search",
];

const securityFeatures = [
  "SSL/TLS encrypted connections",
  "Two-factor authentication (2FA)",
  "Brute force attack protection",
  "IP whitelisting and blacklisting",
  "Session timeout controls",
  "Audit logging",
];

export default function WebmailPage() {
  return (
    <>
      <PageHero
        subtitle="Webmail Hosting"
        title="Access Your Email from Anywhere"
        description="CCS Leeds webmail hosting powered by SmarterMail gives you access to your emails, calendar, contacts and tasks from any device, anywhere in the world."
        cta={{ label: "Get Webmail Hosting", href: "/support#contact" }}
        secondaryCta={{ label: "Back to Email", href: "/email" }}
      />

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            <div id="smartermail" className="bg-white rounded-2xl border border-slate-200 p-8 scroll-mt-24">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">SmarterMail Platform</h2>
              <p className="text-sm text-blue-600 font-medium mb-4">Full-featured business webmail</p>
              <p className="text-slate-600 leading-relaxed mb-6">
                Our webmail is powered by SmarterMail - a feature-rich, secure email platform that
                gives your team everything they need to communicate and collaborate, accessible
                entirely through a web browser with no software to install.
              </p>
              <FeatureList features={smartermailFeatures} />
            </div>

            <div className="space-y-6">
              <div className="bg-blue-600 rounded-2xl p-8 text-white">
                <h3 className="text-xl font-bold mb-3">Access From Any Device</h3>
                <p className="text-blue-100 leading-relaxed mb-4">
                  SmarterMail is fully mobile-responsive and supports ActiveSync - your emails,
                  calendar and contacts sync automatically to your iOS, Android or Windows device.
                </p>
                <FeatureList
                  features={[
                    "iOS and Android support",
                    "Outlook compatibility",
                    "ActiveSync push email",
                    "Calendar and contacts sync",
                    "Works in any web browser",
                  ]}
                  iconColor="text-blue-200"
                  className="[&_span]:text-blue-100"
                />
              </div>

              <div id="smartermail-security" className="bg-white rounded-2xl border border-slate-200 p-8 scroll-mt-24">
                <h3 className="text-xl font-bold text-slate-900 mb-3">SmarterMail security</h3>
                <FeatureList features={securityFeatures} className="mb-6" />
                <Button href="/support#contact" variant="primary" className="w-full justify-center">
                  Get Started
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
