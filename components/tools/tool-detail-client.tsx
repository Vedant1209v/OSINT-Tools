"use client";

import { useEffect } from "react";
import Link from "next/link";
import {
  ExternalLink, Heart, Bookmark, Link2, Share2, CheckCircle2,
  XCircle, Lightbulb, Terminal, ImageIcon, PlayCircle, ArrowLeft,
} from "lucide-react";
import { motion } from "framer-motion";
import { Tool } from "@/types";
import { getCategory } from "@/data/categories";
import { getRelatedTools } from "@/data/tools";
import { ToolCard } from "@/components/tools/tool-card";
import { Badge } from "@/components/ui/primitives";
import { useFavorites, useBookmarks, useRecentlyViewed } from "@/hooks/use-tool-collections";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export function ToolDetailClient({ tool }: { tool: Tool }) {
  const favorites = useFavorites();
  const bookmarks = useBookmarks();
  const recents = useRecentlyViewed();
  const { toast } = useToast();
  const related = getRelatedTools(tool);

  useEffect(() => {
    recents.add(tool.slug);
  }, [tool.slug]); // eslint-disable-line react-hooks/exhaustive-deps

  const isFav = favorites.has(tool.slug);
  const isBookmarked = bookmarks.has(tool.slug);

  function copyLink() {
    navigator.clipboard?.writeText(window.location.href);
    toast({ title: "Link copied to clipboard", variant: "success" });
  }

  function share() {
    if (navigator.share) {
      navigator.share({ title: tool.name, url: window.location.href }).catch(() => {});
    } else {
      copyLink();
    }
  }

  return (
    <div>
      {/* Hero */}
      <div className="relative overflow-hidden border-b border-white/5 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <Link href="/tools" className="mb-6 flex items-center gap-1.5 text-sm text-slate-400 hover:text-primary">
            <ArrowLeft className="h-4 w-4" /> Back to all tools
          </Link>

          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 text-primary shadow-glow">
              <Terminal className="h-9 w-9" />
            </div>
            <div className="flex-1">
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-display text-3xl font-bold text-white sm:text-4xl"
              >
                {tool.name}
              </motion.h1>
              <p className="mt-1 text-slate-400">{tool.tagline}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {tool.categories.map((c) => {
                  const cat = getCategory(c);
                  return cat ? (
                    <Link key={c} href={`/categories/${c}`}>
                      <Badge>{cat.name}</Badge>
                    </Link>
                  ) : null;
                })}
                <span className="inline-flex items-center rounded-full border border-white/10 px-2.5 py-0.5 text-xs capitalize text-slate-400">
                  {tool.pricing}
                </span>
                <span className="inline-flex items-center rounded-full border border-white/10 px-2.5 py-0.5 text-xs capitalize text-slate-400">
                  {tool.difficulty}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={tool.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-secondary px-5 py-2.5 text-sm font-semibold text-background shadow-glow hover:opacity-90"
            >
              Visit Official Website <ExternalLink className="h-4 w-4" />
            </a>
            <button
              onClick={() => favorites.toggle(tool.slug)}
              className={cn(
                "flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm transition-colors",
                isFav ? "border-red-400/40 text-red-400" : "border-white/10 text-slate-300 hover:border-red-400/40 hover:text-red-400"
              )}
            >
              <Heart className={cn("h-4 w-4", isFav && "fill-current")} /> {isFav ? "Favorited" : "Favorite"}
            </button>
            <button
              onClick={() => bookmarks.toggle(tool.slug)}
              className={cn(
                "flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm transition-colors",
                isBookmarked ? "border-secondary/40 text-secondary" : "border-white/10 text-slate-300 hover:border-secondary/40 hover:text-secondary"
              )}
            >
              <Bookmark className={cn("h-4 w-4", isBookmarked && "fill-current")} /> {isBookmarked ? "Bookmarked" : "Bookmark"}
            </button>
            <button onClick={copyLink} className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm text-slate-300 hover:border-primary/40 hover:text-primary">
              <Link2 className="h-4 w-4" /> Copy Link
            </button>
            <button onClick={share} className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm text-slate-300 hover:border-primary/40 hover:text-primary">
              <Share2 className="h-4 w-4" /> Share
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
          <div className="space-y-10">
            <section>
              <h2 className="font-display text-xl font-semibold text-white">Overview</h2>
              <p className="mt-3 leading-relaxed text-slate-400">{tool.longDescription}</p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-white">Use Cases</h2>
              <ul className="mt-3 space-y-2">
                {tool.useCases.map((u) => (
                  <li key={u} className="flex items-start gap-2 text-sm text-slate-400">
                    <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-secondary" /> {u}
                  </li>
                ))}
              </ul>
            </section>

            <div className="grid gap-6 sm:grid-cols-2">
              <section className="glass rounded-2xl p-5">
                <h3 className="flex items-center gap-2 font-display text-base font-semibold text-white">
                  <CheckCircle2 className="h-4 w-4 text-secondary" /> Advantages
                </h3>
                <ul className="mt-3 space-y-2">
                  {tool.advantages.map((a) => (
                    <li key={a} className="text-sm text-slate-400">• {a}</li>
                  ))}
                </ul>
              </section>
              <section className="glass rounded-2xl p-5">
                <h3 className="flex items-center gap-2 font-display text-base font-semibold text-white">
                  <XCircle className="h-4 w-4 text-red-400" /> Limitations
                </h3>
                <ul className="mt-3 space-y-2">
                  {tool.limitations.map((l) => (
                    <li key={l} className="text-sm text-slate-400">• {l}</li>
                  ))}
                </ul>
              </section>
            </div>

            <section>
              <h2 className="font-display text-xl font-semibold text-white">Screenshots</h2>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                {[1, 2].map((n) => (
                  <div key={n} className="glass flex aspect-video items-center justify-center rounded-xl">
                    <div className="text-center text-slate-500">
                      <ImageIcon className="mx-auto h-8 w-8" />
                      <p className="mt-2 text-xs">Screenshot placeholder</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-white">Tutorial</h2>
              <div className="glass mt-3 flex aspect-video items-center justify-center rounded-xl">
                <div className="text-center text-slate-500">
                  <PlayCircle className="mx-auto h-10 w-10" />
                  <p className="mt-2 text-xs">Video tutorial placeholder</p>
                </div>
              </div>
            </section>
          </div>

          <aside className="space-y-6">
            <div className="glass rounded-2xl p-5">
              <h3 className="text-sm font-semibold text-white">Quick Facts</h3>
              <dl className="mt-3 space-y-2 text-sm">
                <div className="flex justify-between"><dt className="text-slate-500">Pricing</dt><dd className="capitalize text-slate-300">{tool.pricing}</dd></div>
                <div className="flex justify-between"><dt className="text-slate-500">Difficulty</dt><dd className="capitalize text-slate-300">{tool.difficulty}</dd></div>
                <div className="flex justify-between"><dt className="text-slate-500">Popularity</dt><dd className="text-slate-300">{tool.popularity}/100</dd></div>
                <div className="flex justify-between"><dt className="text-slate-500">Tags</dt><dd className="text-right text-slate-300">{tool.tags.slice(0, 3).join(", ")}</dd></div>
              </dl>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="font-display text-2xl font-bold text-white">Alternatives & Related Tools</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r, i) => (
                <ToolCard key={r.id} tool={r} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
