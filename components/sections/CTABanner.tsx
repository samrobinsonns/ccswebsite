import { Button } from "@/components/ui/Button";

export function CTABanner() {
  return (
    <section className="py-20 bg-gradient-to-r from-slate-900 to-blue-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Ready to upgrade your connectivity?
        </h2>
        <p className="text-blue-200 text-lg mb-8 max-w-2xl mx-auto">
          Talk to our specialists today. We&apos;ll design a bespoke solution to match your exact
          requirements - no jargon, no hidden costs.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button href="/support#contact" size="lg" variant="primary">
            Get a Free Quote
          </Button>
          <Button
            href="tel:+441132946699"
            size="lg"
            variant="outline"
            className="text-white border-white/40 hover:bg-white/10"
          >
            Call +44 (0113) 294 66 99
          </Button>
        </div>
      </div>
    </section>
  );
}
