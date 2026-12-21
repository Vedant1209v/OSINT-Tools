"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { Search, LayoutDashboard, BookOpen, Info, Mail, Shield } from "lucide-react";
import { tools } from "@/data/tools";
import { categories } from "@/data/categories";

const staticPages = [
  { label: "Home", href: "/", icon: Shield },
  { label: "All Tools", href: "/tools", icon: Search },
  { label: "Categories", href: "/categories", icon: LayoutDashboard },
  { label: "Blog", href: "/blog", icon: BookOpen },
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "About", href: "/about", icon: Info },
  { label: "Contact", href: "/contact", icon: Mail },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    function handler(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const topTools = useMemo(() => tools.slice(0, 12), []);

  function go(href: string) {
    setOpen(false);
    router.push(href);
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[110] flex items-start justify-center bg-black/70 pt-24 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        className="glass-strong w-full max-w-lg overflow-hidden rounded-2xl shadow-glow"
        onClick={(e) => e.stopPropagation()}
      >
        <Command label="Command Palette" className="w-full">
          <div className="flex items-center gap-2 border-b border-white/10 px-4">
            <Search className="h-4 w-4 text-slate-400" />
            <Command.Input
              autoFocus
              placeholder="Search tools, categories, pages..."
              className="h-12 w-full bg-transparent text-sm text-white placeholder:text-slate-500 outline-none"
            />
            <kbd className="rounded border border-white/10 px-1.5 py-0.5 text-[10px] text-slate-500">ESC</kbd>
          </div>
          <Command.List className="max-h-80 overflow-y-auto p-2">
            <Command.Empty className="p-4 text-center text-sm text-slate-500">No results found.</Command.Empty>

            <Command.Group heading="Pages" className="px-2 py-1 text-xs uppercase tracking-wide text-slate-500">
              {staticPages.map((p) => (
                <Command.Item
                  key={p.href}
                  onSelect={() => go(p.href)}
                  className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-sm text-slate-200 aria-selected:bg-primary/10 aria-selected:text-primary"
                >
                  <p.icon className="h-4 w-4" /> {p.label}
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="Categories" className="px-2 py-1 text-xs uppercase tracking-wide text-slate-500">
              {categories.slice(0, 8).map((c) => (
                <Command.Item
                  key={c.slug}
                  onSelect={() => go(`/categories/${c.slug}`)}
                  className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-sm text-slate-200 aria-selected:bg-primary/10 aria-selected:text-primary"
                >
                  {c.name}
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="Tools" className="px-2 py-1 text-xs uppercase tracking-wide text-slate-500">
              {topTools.map((t) => (
                <Command.Item
                  key={t.slug}
                  onSelect={() => go(`/tools/${t.slug}`)}
                  className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-sm text-slate-200 aria-selected:bg-primary/10 aria-selected:text-primary"
                >
                  {t.name}
                  <span className="ml-auto text-xs text-slate-500">{t.categories[0]}</span>
                </Command.Item>
              ))}
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
