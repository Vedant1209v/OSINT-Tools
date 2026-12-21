"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { testimonials } from "@/data/site";
import { Section, Eyebrow } from "@/components/ui/primitives";

export function TestimonialsSection() {
  return (
    <Section className="border-t border-white/5">
      <div className="mb-10 text-center">
        <Eyebrow>Trusted by practitioners</Eyebrow>
        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">What the community says</h2>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="glass neon-border rounded-2xl p-6"
          >
            <Quote className="h-6 w-6 text-primary/50" />
            <p className="mt-4 text-sm leading-relaxed text-slate-300">"{t.quote}"</p>
            <div className="mt-5 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary/30 to-accent/30 text-sm font-semibold text-white">
                {t.name.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-medium text-white">{t.name}</p>
                <p className="text-xs text-slate-500">{t.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
