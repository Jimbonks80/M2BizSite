import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/lib/content";

export function Services() {
  return (
    <section
      id="services"
      className="border-t border-[var(--color-border-subtle)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Our Services"
            title={
              <>
                Everything your home needs
                <br className="hidden sm:block" /> to stay comfortable.
              </>
            }
            description="Four pillars of residential HVAC, all under one roof."
          />
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
