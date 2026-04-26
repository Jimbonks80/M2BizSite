import { Button } from "@/components/ui/Button";
import { business } from "@/lib/content";

const STREAMS = [
  { top: "12%", duration: "5.5s", delay: "0s" },
  { top: "26%", duration: "7s", delay: "1.2s" },
  { top: "42%", duration: "4.8s", delay: "0.4s" },
  { top: "58%", duration: "6.2s", delay: "2s" },
  { top: "73%", duration: "5s", delay: "0.8s" },
  { top: "88%", duration: "7.5s", delay: "1.6s" },
];

export function AirflowBand() {
  return (
    <section
      aria-label="Perfect indoor climate"
      className="relative isolate overflow-hidden border-y border-[var(--color-border-subtle)] bg-[var(--color-surface-0)] py-32 sm:py-40"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, var(--color-accent-glow), transparent 70%)",
        }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {STREAMS.map((s, i) => (
          <span
            key={i}
            className="airflow-stream"
            style={{
              top: s.top,
              animationDuration: s.duration,
              animationDelay: s.delay,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-[var(--color-accent)]">
          Perfect Indoor Climate
        </p>
        <h2 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-bold uppercase leading-tight tracking-tight sm:text-5xl md:text-6xl">
          Cool air, every room.
          <br />
          Warm homes, every winter.
        </h2>
        <p className="mt-6 text-base text-[var(--color-text-muted)] sm:text-lg">
          From routine maintenance to complete system replacements, we keep your
          home comfortable year-round.
        </p>
        <div className="mt-10 flex justify-center">
          <Button href={business.phoneHref} size="lg">
            Schedule Service
          </Button>
        </div>
      </div>
    </section>
  );
}
