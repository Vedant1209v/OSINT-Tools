"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Search, ShieldHalf, ChevronDown, Command } from "lucide-react";
import { categories } from "@/data/categories";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Tools", href: "/tools" },
  { label: "Blog", href: "/blog" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur-lg">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent shadow-glow">
            <ShieldHalf className="h-5 w-5 text-background" />
          </div>
          <span className="font-display text-lg font-semibold tracking-wide text-white">
            CyberIntel<span className="text-primary">X</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          <div
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <button className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm text-slate-300 hover:text-primary transition-colors">
              Categories <ChevronDown className="h-3.5 w-3.5" />
            </button>
            <AnimatePresence>
              {megaOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="absolute left-1/2 top-full z-50 w-[640px] -translate-x-1/2 pt-2"
                >
                  <div className="glass-strong grid grid-cols-2 gap-1 rounded-2xl p-4 shadow-card">
                    {categories.map((c) => (
                      <Link
                        key={c.slug}
                        href={`/categories/${c.slug}`}
                        className="rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-primary/10 hover:text-primary transition-colors"
                      >
                        {c.name}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-lg px-3 py-2 text-sm text-slate-300 hover:text-primary transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            onClick={() => {
              const evt = new KeyboardEvent("keydown", { key: "k", metaKey: true });
              window.dispatchEvent(evt);
            }}
            className="flex items-center gap-2 rounded-lg border border-white/10 bg-surface/60 px-3 py-1.5 text-sm text-slate-400 hover:border-primary/40 hover:text-white transition-colors"
          >
            <Search className="h-3.5 w-3.5" />
            Search
            <kbd className="ml-2 flex items-center gap-0.5 rounded border border-white/10 px-1.5 text-[10px] text-slate-500">
              <Command className="h-2.5 w-2.5" />K
            </kbd>
          </button>
          <Link
            href="/tools"
            className="rounded-lg bg-gradient-to-r from-primary to-secondary px-4 py-2 text-sm font-medium text-background shadow-glow hover:opacity-90 transition-opacity"
          >
            Explore Tools
          </Link>
        </div>

        <button
          className="lg:hidden text-slate-300"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/5 lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {[{ label: "Categories", href: "/categories" }, ...navLinks].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-lg px-3 py-2.5 text-sm text-slate-300 hover:bg-primary/10 hover:text-primary"
                  )}
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
