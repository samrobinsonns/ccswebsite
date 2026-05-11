import { cn } from "@/lib/utils";

interface FeatureListProps {
  features: string[];
  className?: string;
  iconColor?: string;
}

export function FeatureList({
  features,
  className,
  iconColor = "text-blue-500",
}: FeatureListProps) {
  return (
    <ul className={cn("space-y-2", className)}>
      {features.map((feature) => (
        <li key={feature} className="flex items-start gap-2.5">
          <svg
            className={cn("w-4 h-4 mt-0.5 shrink-0", iconColor)}
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
              clipRule="evenodd"
            />
          </svg>
          <span className="text-sm text-slate-600 leading-snug">{feature}</span>
        </li>
      ))}
    </ul>
  );
}
