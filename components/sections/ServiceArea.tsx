import { Check } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { serviceAreas } from "@/lib/content";

export function ServiceArea() {
  return (
    <section
      id="service-area"
      className="border-t border-[var(--color-border-subtle)] py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[var(--color-accent)]">
            Service Area
          </p>
          <h2 className="mt-6 font-[family-name:var(--font-display)] text-3xl font-bold uppercase leading-tight tracking-tight sm:text-4xl md:text-5xl">
            Proudly serving Lake Norman &amp; beyond.
          </h2>
          <p className="mt-6 max-w-md text-base text-[var(--color-text-muted)] sm:text-lg">
            Headquartered in Huntersville, we cover the towns and neighborhoods
            you call home. If you don&apos;t see yours listed, give us a call —
            we probably still serve you.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
            {serviceAreas.map((area) => (
              <li
                key={area}
                className="flex items-center gap-3 border-b border-[var(--color-border-subtle)] py-3 text-base text-[var(--color-text-primary)]"
              >
                <Check
                  size={18}
                  className="shrink-0 text-[var(--color-accent)]"
                />
                {area}
              </li>
            ))}
            <li className="col-span-2 flex items-center gap-3 py-3 text-sm italic text-[var(--color-text-muted)]">
              <Check size={18} className="shrink-0 text-[var(--color-accent)]" />
              ...and surrounding areas
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
