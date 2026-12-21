"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { categories } from "@/data/categories";
import { getToolsByCategory } from "@/data/tools";
import { Section, Eyebrow } from "@/components/ui/primitives";

export function CategoryGrid() {
  return (
    <Section className="border-t border-white/5">
      <div className="mb-10 text-center">
        <Eyebrow>Browse by discipline</Eyebrow>
        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">20 Categories, One Hub</h2>
        <p className="mx-auto mt-3 max-w-xl text-slate-400">
          From reconnaissance to reverse engineering — find the right tool for the phase of work you're in.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {categories.map((cat, i) => {
          const Icon = (Icons as any)[cat.icon] ?? Icons.Shield;
          const count = getToolsByCategory(cat.slug).length;
          return (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(i * 0.03, 0.3) }}
            >
              <Link
                href={`/categories/${cat.slug}`}
                className="glass neon-border group flex h-full flex-col rounded-xl p-4 transition-transform hover:-translate-y-1"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-3 text-sm font-semibold text-white">{cat.name}</h3>
                <p className="mt-1 text-xs text-slate-500">{count} tools</p>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
