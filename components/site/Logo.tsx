import { cn } from "@/lib/cn";

type Props = {
  showWordmark?: boolean;
  className?: string;
};

export function Logo({ showWordmark = true, className }: Props) {
  return (
    <span className={cn("inline-flex items-baseline gap-2", className)}>
      <span className="font-[family-name:var(--font-mono)] text-xl font-bold leading-none tracking-tight">
        <span className="text-[var(--color-text-primary)]">M</span>
        <sup className="text-[var(--color-accent)]">2</sup>
      </span>
      {showWordmark ? (
        <span className="hidden font-semibold uppercase tracking-wider text-[var(--color-text-primary)] sm:inline-block sm:text-sm">
          M Squared
          <span className="ml-1 text-[var(--color-text-muted)]">
            Heating &amp; Air
          </span>
        </span>
      ) : null}
    </span>
  );
}
