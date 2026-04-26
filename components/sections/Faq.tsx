"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { faqs } from "@/lib/content";
import { cn } from "@/lib/cn";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-t border-[var(--color-border-subtle)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="We answer your HVAC FAQs."
          />
        </Reveal>
        <ul className="mt-16 divide-y divide-[var(--color-border-subtle)] border-y border-[var(--color-border-subtle)]">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <li key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span
                    className={cn(
                      "text-base font-semibold transition sm:text-lg",
                      isOpen
                        ? "text-[var(--color-accent)]"
                        : "text-[var(--color-text-primary)]",
                    )}
                  >
                    {faq.question}
                  </span>
                  <Plus
                    size={20}
                    className={cn(
                      "shrink-0 transition-transform text-[var(--color-accent)]",
                      isOpen ? "rotate-45" : "rotate-0",
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-10 text-base leading-relaxed text-[var(--color-text-muted)]">
                        {faq.answer}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
