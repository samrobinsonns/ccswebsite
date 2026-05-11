"use client";

import Link from "next/link";

const links = [
  { href: "#overview", label: "Overview" },
  { href: "#plans", label: "Compare plans" },
  { href: "#fttc", label: "FTTC" },
  { href: "#llu", label: "LLU" },
] as const;

export function BroadbandSectionNav() {
  return (
    <nav
      className="sticky top-16 md:top-[4.5rem] z-30 border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80"
      aria-label="On this page"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ul className="flex flex-wrap gap-1 py-2 text-sm">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="inline-flex items-center rounded-lg px-3 py-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900 font-medium transition-colors"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
