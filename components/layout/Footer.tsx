import Link from "next/link";
import Image from "next/image";
import { navigation, contactInfo } from "@/data/navigation";

const footerLinks = [
  { label: "Terms", href: "/terms" },
  { label: "About", href: "/about" },
  { label: "Privacy", href: "/privacy" },
  { label: "Customers", href: "/customers" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand + contact */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <Image
                src="/images/logo.png"
                alt="CCS Leeds"
                width={48}
                height={48}
                className="h-10 w-auto object-contain"
                unoptimized
              />
              <div>
              <div className="font-semibold text-slate-300 tracking-widest text-base leading-tight uppercase">CCS Leeds</div>
              <div className="text-xs text-slate-500 tracking-wide leading-tight">Internet Solutions</div>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed mb-5">
              Leading experts in UK networks, providing professional services in internet
              connectivity, hosting, telephony and network security.
            </p>
            <div className="space-y-2 text-sm">
              <a
                href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
              >
                <svg className="w-4 h-4 text-blue-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {contactInfo.phone}
              </a>
              <a
                href={`mailto:${contactInfo.email}`}
                className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
              >
                <svg className="w-4 h-4 text-blue-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                {contactInfo.email}
              </a>
              <div className="flex items-start gap-2 text-slate-400 text-xs leading-relaxed">
                <svg className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>
                  {contactInfo.address.company}<br />
                  {contactInfo.address.line1}<br />
                  {contactInfo.address.line2}
                </span>
              </div>
            </div>
          </div>

          {/* Services nav columns */}
          {navigation
            .filter((item) => item.children && item.label !== "Home")
            .slice(0, 3)
            .map((item) => (
              <div key={item.href}>
                <h3 className="font-semibold text-white text-sm mb-4">{item.label}</h3>
                <ul className="space-y-2">
                  {item.children!.slice(0, 8).map((child) => (
                    <li key={`${child.label}-${child.href}`}>
                      <Link
                        href={child.href}
                        className="text-sm text-slate-400 hover:text-white transition-colors"
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href={item.href}
                      className="text-sm text-blue-400 hover:text-blue-300 font-medium transition-colors"
                    >
                      View all {item.label} →
                    </Link>
                  </li>
                </ul>
              </div>
            ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            © {currentYear} CCS Leeds - C.C.S. (Leeds) Ltd. All rights reserved.
          </p>
          <nav className="flex items-center gap-5">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-slate-500 hover:text-slate-300 transition-colors uppercase tracking-wide"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
