import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/lib/content";

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative flex h-full flex-col rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-1)] p-8 transition hover:-translate-y-1 hover:border-[var(--color-accent)] hover:shadow-[0_0_40px_var(--color-accent-glow)]"
    >
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-surface-2)] text-[var(--color-accent)] transition group-hover:bg-[var(--color-accent)] group-hover:text-[var(--color-surface-0)]">
        <Icon size={24} />
      </div>
      <h3 className="mt-6 font-[family-name:var(--font-display)] text-xl font-bold uppercase tracking-wide">
        {service.title}
      </h3>
      <p className="mt-3 flex-1 text-sm text-[var(--color-text-muted)]">
        {service.description}
      </p>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent)]">
        Learn more
        <ArrowRight size={16} className="transition group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
