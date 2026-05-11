import Link from "next/link";
import { highlightedServices } from "@/data/services";

export function HighlightedServices() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Popular Services</h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Trusted by businesses and individuals across the UK for reliable, affordable connectivity
            and hosting.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {highlightedServices.map((service, i) => (
            <div
              key={service.href}
              className={`rounded-xl p-8 border ${
                i % 2 === 0
                  ? "bg-slate-900 border-slate-800 text-white"
                  : "bg-blue-50 border-blue-100"
              }`}
            >
              <h3
                className={`text-xl font-bold mb-3 ${
                  i % 2 === 0 ? "text-white" : "text-slate-900"
                }`}
              >
                {service.title}
              </h3>
              <p
                className={`text-sm leading-relaxed mb-5 ${
                  i % 2 === 0 ? "text-slate-300" : "text-slate-600"
                }`}
              >
                {service.description}
              </p>
              <Link
                href={service.href}
                className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
                  i % 2 === 0
                    ? "text-blue-400 hover:text-blue-300"
                    : "text-blue-600 hover:text-blue-700"
                } transition-colors`}
              >
                Read More
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
