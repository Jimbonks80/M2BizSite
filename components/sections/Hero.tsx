import { Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { business } from "@/lib/content";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 80% 0%, var(--color-accent-glow), transparent 60%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, transparent 0%, transparent calc(100% - 1px), var(--color-border-subtle) 100%)",
          backgroundSize: "100% 96px",
        }}
      />

      <div className="relative mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-center px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-[var(--color-accent)]">
          Residential HVAC · Huntersville, NC
        </p>
        <h1 className="mt-6 max-w-4xl font-[family-name:var(--font-display)] text-5xl font-bold uppercase leading-[0.95] tracking-tight sm:text-7xl lg:text-[7rem]">
          Comfort, <span className="text-[var(--color-accent)]">squared.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-lg text-[var(--color-text-muted)] sm:text-xl">
          Honest residential HVAC service for Huntersville and the surrounding
          Lake Norman area. Cooling, heating, heat pumps, and maintenance plans
          done right the first time.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button href="#services" size="lg">
            Schedule Service
          </Button>
          <Button href={business.phoneHref} variant="ghost" size="lg">
            <Phone size={16} />
            Call {business.phone}
          </Button>
        </div>
      </div>
    </section>
  );
}
