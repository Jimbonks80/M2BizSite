import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { trustPillars } from "@/lib/content";

export function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="border-t border-[var(--color-border-subtle)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Why Choose M Squared"
            title="Built on trust. Backed by experience."
            description="A locally-owned company that treats every home like our own."
          />
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {trustPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex flex-col items-start rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-1)] p-6"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-surface-2)] text-[var(--color-accent)]">
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-4 text-base font-bold uppercase tracking-wide">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
