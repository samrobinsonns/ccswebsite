import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CTABanner } from "@/components/sections/CTABanner";
import { FeatureList } from "@/components/ui/FeatureList";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Web Hosting",
  description:
    "Quality web hosting from CCS Leeds. Affordable, secure and reliable website hosting for personal sites, small businesses and large corporations. Free domain on annual plans.",
};

const plans = [
  {
    id: "personal",
    title: "Personal Website Hosting",
    subtitle: "For individuals and hobbyists",
    description: "Reliable and cheap web hosting for residential and single user websites. Secure, feature-rich and easy to manage.",
    features: [
      "Shared hosting environment",
      "Free domain on annual plan",
      "Email accounts included",
      "PHP and MySQL support",
      "cPanel control panel",
      "99.9% uptime guarantee",
      "UK data centre hosted",
    ],
  },
  {
    id: "small-business",
    title: "Small Business Web Hosting",
    subtitle: "Grow your business online",
    description: "Affordable prices on secure and reliable web hosting to help your company grow to its full potential online.",
    features: [
      "Enhanced resources",
      "Free domain included",
      "Multiple email accounts",
      "PHP, MySQL, Perl support",
      "SSL certificate available",
      "Site builder tools",
      "Priority email support",
    ],
  },
  {
    id: "developer",
    title: "Developer Web Hosting",
    subtitle: "For web developers & agencies",
    description: "Powerful hosting with the tools developers need - SSH access, multiple PHP versions, Git, and full database management.",
    features: [
      "SSH access",
      "Multiple PHP versions",
      "Git version control",
      "Staging environments",
      "Full database management",
      "Cron job support",
      "WordPress optimised",
    ],
  },
  {
    id: "company",
    title: "Company Website Hosting",
    subtitle: "Professional managed hosting",
    description: "Fully managed high-quality hosting for business websites, with the highest specification modern technology has to offer.",
    features: [
      "Managed hosting service",
      "Daily automated backups",
      "Advanced security monitoring",
      "SSL certificate included",
      "Priority technical support",
      "99.9% uptime SLA",
      "Scalable resources on demand",
    ],
  },
  {
    id: "corporate",
    title: "Corporate Website Hosting",
    subtitle: "Enterprise-grade performance",
    description: "Enterprise hosting solutions for large organisations requiring the highest levels of performance, security and dedicated support.",
    features: [
      "Dedicated resources",
      "99.99% uptime SLA",
      "Enterprise-grade firewalls",
      "Load balancing available",
      "Disaster recovery options",
      "Dedicated account manager",
      "Custom SLA agreements",
    ],
  },
  {
    id: "reseller",
    title: "Reseller Web Hosting",
    subtitle: "Host your clients' websites",
    description: "Create unlimited websites on Windows and Linux platforms and resell hosting to your own clients under your own brand.",
    features: [
      "Unlimited websites",
      "Windows and Linux platforms",
      "WHM control panel",
      "White-label reselling",
      "Site builder included",
      "Full scripting support",
      "Database solutions",
    ],
  },
];

export default function WebHostingPage() {
  return (
    <>
      <PageHero
        subtitle="Web Hosting"
        title="High Speed & Secure Website Hosting"
        description="CCS Leeds provide high quality web hosting for a variety of large corporations and small businesses across a vast range of sectors. Customised, reliable and secure."
        cta={{ label: "View Hosting Plans", href: "#personal" }}
        secondaryCta={{ label: "Talk to Us", href: "/support#contact" }}
      />

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Web Hosting Plans</h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              All plans hosted on secure UK servers with free domain on annual packages, email accounts
              and 99.9% uptime guarantee.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {plans.map((plan) => (
              <Card key={plan.id} hover padding="lg" className="flex flex-col">
                <div id={plan.id} className="scroll-mt-24 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-slate-900 mb-0.5">{plan.title}</h3>
                  <p className="text-sm text-blue-600 font-medium mb-3">{plan.subtitle}</p>
                  <p className="text-sm text-slate-500 leading-relaxed mb-5">{plan.description}</p>
                  <FeatureList features={plan.features} className="mb-6 flex-1" />
                  <Button href="/support#contact" variant="outline" size="sm" className="self-start">
                    Get a Quote
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Why CCS Leeds Hosting?</h2>
                <p className="text-slate-600 leading-relaxed mb-4">
                  As business grows rapidly online, fast web hosting becomes more essential to accommodate
                  customer needs. CCS Leeds provide high speed web hosting services on reliable and secure
                  servers to ensure you get the best online service for your business.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  From single-page personal sites to high-traffic corporate platforms, our hosting
                  infrastructure is built for reliability - with UK data centres, daily backups and
                  round-the-clock support.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-4">All Hosting Includes</h3>
                <FeatureList
                  features={[
                    "UK-based data centres",
                    "99.9% uptime guarantee",
                    "Daily automated backups",
                    "Free SSL certificate on business plans",
                    "24/7 technical support",
                    "cPanel / WHM control panel",
                    "One-click WordPress install",
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
