import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureList } from "@/components/ui/FeatureList";
import { CTABanner } from "@/components/sections/CTABanner";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Email Hosting Services",
  description:
    "Managed email hosting, anti-spam services, webmail, mobile email and Exchange hosting from CCS Leeds. Reliable and secure business email solutions.",
};

const emailServices = [
  {
    id: "hosting",
    title: "Email Hosting Services",
    subtitle: "Reliable Business Email",
    description:
      "Professional email hosting with generous storage, multiple accounts, and robust infrastructure ensuring your business communications never fail.",
    features: [
      "Custom domain email (@yourcompany.co.uk)",
      "Generous mailbox storage",
      "IMAP, POP3 and SMTP",
      "Webmail access",
      "Mobile device support",
      "Email forwarding and aliases",
      "99.9% uptime guarantee",
    ],
  },
  {
    id: "anti-spam",
    title: "Anti-Spam Services",
    subtitle: "Keep Your Inbox Clean",
    description:
      "Advanced spam and virus filtering to protect your business from unwanted emails, phishing attacks and malware.",
    features: [
      "Real-time spam filtering",
      "Virus and malware scanning",
      "Phishing protection",
      "Quarantine management",
      "Customisable filter rules",
      "Whitelist and blacklist controls",
      "Regular filter updates",
    ],
  },
  {
    id: "webmail",
    title: "Webmail Hosting",
    subtitle: "Access Email Anywhere",
    description:
      "Access your emails from anywhere in the world and on any device with SmarterMail-powered webmail from CCS Leeds.",
    features: [
      "SmarterMail platform",
      "Calendar and contacts sync",
      "Tasks and notes",
      "Mobile-responsive interface",
      "Secure HTTPS access",
      "Two-factor authentication",
      "Shared calendars",
    ],
  },
  {
    id: "exchange",
    title: "Managed Exchange Hosting",
    subtitle: "Enterprise Email Collaboration",
    description:
      "Hosted Microsoft Exchange providing enterprise-level email, calendar and contacts synchronisation across all your devices.",
    features: [
      "Hosted Exchange 2019+",
      "Outlook integration",
      "ActiveSync for mobile",
      "Shared calendars and contacts",
      "Global Address List",
      "Distribution groups",
      "Automatic failover",
    ],
  },
  {
    id: "mobile",
    title: "Mobile Email",
    subtitle: "Email on the Go",
    description:
      "Seamless email access on iOS, Android and Windows devices using ActiveSync, IMAP or Exchange Active Sync protocols.",
    features: [
      "iOS and Android support",
      "ActiveSync push email",
      "Calendar sync",
      "Contacts sync",
      "Remote device wipe",
      "Encrypted connections",
      "Easy device setup",
    ],
  },
];

export default function EmailPage() {
  return (
    <>
      <PageHero
        subtitle="Email Services"
        title="Secure, Managed Business Email Hosting"
        description="Professional email hosting solutions for businesses of all sizes - from simple mailboxes to full managed Exchange with anti-spam and mobile email access."
        cta={{ label: "Get Started", href: "/support#contact" }}
      />

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {emailServices.map((service) => (
              <Card key={service.id} hover className="flex flex-col" padding="lg">
                <div id={service.id} className="scroll-mt-24 flex flex-col flex-1">
                  <h2 className="text-xl font-bold text-slate-900 mb-1">{service.title}</h2>
                  <p className="text-sm font-medium text-blue-600 mb-3">{service.subtitle}</p>
                  <p className="text-sm text-slate-500 leading-relaxed mb-5">{service.description}</p>
                  <FeatureList features={service.features} className="mb-6 flex-1" />
                  <Button href="/support#contact" variant="outline" size="sm" className="self-start">
                    Enquire Now
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
