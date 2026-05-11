import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { contactInfo } from "@/data/navigation";

export const metadata: Metadata = {
  title: "Support & Contact",
  description:
    "Contact CCS Leeds for support, raise a ticket, check network status, or explore our FAQ and tutorials. We are here to help.",
};

const supportOptions = [
  {
    id: "contact",
    title: "Contact Us",
    description: "Get in touch with our team for sales enquiries, general questions or technical discussions.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    action: { label: "Send an email", href: `mailto:${contactInfo.email}` },
  },
  {
    id: "ticket",
    title: "Create a Support Ticket",
    description: "Raise a technical support ticket and our team will investigate and respond promptly.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    ),
    action: { label: "Open a ticket", href: "https://www.ccsleeds.co.uk/support" },
  },
  {
    id: "status",
    title: "Network Status",
    description: "Check the current status of our network, services and any ongoing maintenance windows.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    action: { label: "View status page", href: "/support/status" },
  },
  {
    id: "login",
    title: "Services Login",
    description: "Log in to your CCS Leeds customer portal to manage your services, billing and account details.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    action: { label: "Customer login", href: "#login" },
  },
  {
    id: "faq",
    title: "FAQ",
    description: "Browse frequently asked questions covering our broadband, hosting, VoIP and billing services.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    action: { label: "Browse FAQ", href: "/support/faq" },
  },
  {
    id: "tutorials",
    title: "Tutorials",
    description: "Step-by-step guides and tutorials to help you set up and get the most from your CCS Leeds services.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    action: { label: "View tutorials", href: "/support/tutorials" },
  },
];

export default function SupportPage() {
  return (
    <>
      <PageHero
        subtitle="Support"
        title="How Can We Help?"
        description="Our team of specialists are on hand to help with any questions, technical issues, or new service enquiries."
        cta={{ label: `Call ${contactInfo.phone}`, href: `tel:${contactInfo.phone.replace(/\s/g, "")}` }}
      />

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {supportOptions.map((option) => (
              <div
                key={option.id}
                id={option.id}
                className="scroll-mt-24 bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-200 flex flex-col"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                  {option.icon}
                </div>
                <h2 className="text-lg font-bold text-slate-900 mb-2">{option.title}</h2>
                <p className="text-sm text-slate-500 leading-relaxed flex-1 mb-4">{option.description}</p>
                <a
                  href={option.action.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                >
                  {option.action.label}
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            ))}
          </div>

          {/* Contact details panel */}
          <div className="mt-12 bg-gradient-to-br from-slate-900 to-blue-950 rounded-2xl p-8 md:p-12 text-white">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-2xl font-bold mb-3">Get in Touch Directly</h2>
                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  Prefer to talk? Call us on the number below or visit us at our Seacroft Trade Park
                  offices in Leeds.
                </p>
                <div className="space-y-3 text-sm">
                  <a
                    href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
                    className="flex items-center gap-3 text-white hover:text-blue-300 transition-colors"
                  >
                    <span className="w-8 h-8 bg-blue-600/30 rounded-lg flex items-center justify-center shrink-0">
                      <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </span>
                    <span className="font-semibold">{contactInfo.phone}</span>
                  </a>
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors"
                  >
                    <span className="w-8 h-8 bg-blue-600/30 rounded-lg flex items-center justify-center shrink-0">
                      <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </span>
                    {contactInfo.email}
                  </a>
                </div>
              </div>
              <div className="text-sm text-slate-400">
                <p className="font-semibold text-white mb-1">{contactInfo.address.company}</p>
                <p>{contactInfo.address.line1}</p>
                <p>{contactInfo.address.line2}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
