"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/data/site";
import { Section, Eyebrow } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section className="border-t border-white/5">
      <div className="mb-10 text-center">
        <Eyebrow>Good to know</Eyebrow>
        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">Frequently Asked Questions</h2>
      </div>
      <div className="mx-auto max-w-2xl space-y-3">
        {faqs.map((faq, i) => (
          <div key={faq.question} className="glass overflow-hidden rounded-xl">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="text-sm font-medium text-white">{faq.question}</span>
              <ChevronDown className={cn("h-4 w-4 shrink-0 text-primary transition-transform", open === i && "rotate-180")} />
            </button>
            <AnimatePresence>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-4 text-sm text-slate-400">{faq.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </Section>
  );
}
