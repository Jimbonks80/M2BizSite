import { Star } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { testimonials } from "@/lib/content";

export function Testimonials() {
  return (
    <section className="border-t border-[var(--color-border-subtle)] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Customer Reviews"
            title="4.9 ★ from your neighbors."
            description="Real homeowners across the Lake Norman area trust M Squared with their comfort."
          />
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <figure
                key={i}
                className="relative flex h-full flex-col rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-1)] p-8"
              >
                <div className="flex gap-1">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star
                      key={j}
                      size={16}
                      className="fill-[var(--color-accent)] text-[var(--color-accent)]"
                    />
                  ))}
                </div>
                <blockquote className="mt-5 text-base leading-relaxed text-[var(--color-text-primary)]">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 text-sm text-[var(--color-text-muted)]">
                  — {t.name}, {t.town}
                </figcaption>
                <span className="absolute right-6 top-6 text-[10px] font-bold uppercase tracking-widest text-[var(--color-text-muted)]">
                  Google
                </span>
              </figure>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
