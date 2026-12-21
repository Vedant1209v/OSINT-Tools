"use client";

import { motion } from "framer-motion";
import { siteStats } from "@/data/site";
import { AnimatedCounter } from "@/components/home/animated-counter";
import { Section } from "@/components/ui/primitives";

export function StatsSection() {
  return (
    <Section className="py-10 sm:py-14">
      <div className="glass grid grid-cols-2 gap-6 rounded-2xl p-8 sm:grid-cols-4">
        {siteStats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="text-center"
          >
            <p className="text-3xl font-bold text-white sm:text-4xl">
              <AnimatedCounter value={stat.value} suffix={stat.label === "Monthly visitors" ? "+" : ""} />
            </p>
            <p className="mt-1 text-xs text-slate-400 sm:text-sm">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
