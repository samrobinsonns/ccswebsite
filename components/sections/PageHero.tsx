import { Button } from "@/components/ui/Button";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  description?: string;
  cta?: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
  badge?: string;
}

export function PageHero({
  title,
  subtitle,
  description,
  cta,
  secondaryCta,
  badge,
}: PageHeroProps) {
  return (
    <section className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          {badge && (
            <div className="inline-flex items-center gap-2 bg-blue-600/20 text-blue-300 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-500/30">
              {badge}
            </div>
          )}
          {subtitle && (
            <p className="text-blue-400 font-semibold text-sm uppercase tracking-widest mb-2">
              {subtitle}
            </p>
          )}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4">
            {title}
          </h1>
          {description && (
            <p className="text-slate-300 text-lg leading-relaxed mb-8">{description}</p>
          )}
          {(cta || secondaryCta) && (
            <div className="flex flex-wrap gap-3">
              {cta && (
                <Button href={cta.href} size="lg" variant="primary">
                  {cta.label}
                </Button>
              )}
              {secondaryCta && (
                <Button
                  href={secondaryCta.href}
                  size="lg"
                  variant="outline"
                  className="text-white border-white/40 hover:bg-white/10"
                >
                  {secondaryCta.label}
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
