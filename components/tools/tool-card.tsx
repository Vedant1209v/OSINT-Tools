"use client";

import Link from "next/link";
import { useState, MouseEvent } from "react";
import { motion } from "framer-motion";
import { Heart, Bookmark, Link2, Share2, ExternalLink, Terminal } from "lucide-react";
import { Tool } from "@/types";
import { Badge } from "@/components/ui/primitives";
import { getCategory } from "@/data/categories";
import { useFavorites, useBookmarks } from "@/hooks/use-tool-collections";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const pricingLabel: Record<Tool["pricing"], string> = {
  free: "Free",
  freemium: "Freemium",
  paid: "Paid",
};

export function ToolCard({ tool, index = 0 }: { tool: Tool; index?: number }) {
  const favorites = useFavorites();
  const bookmarks = useBookmarks();
  const { toast } = useToast();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const primaryCategory = getCategory(tool.categories[0]);
  const isFav = favorites.has(tool.slug);
  const isBookmarked = bookmarks.has(tool.slug);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -6, y: px * 6 });
  }

  function resetTilt() {
    setTilt({ x: 0, y: 0 });
  }

  function handleAction(e: MouseEvent, action: () => void) {
    e.preventDefault();
    e.stopPropagation();
    action();
  }

  function copyLink() {
    const url = `${typeof window !== "undefined" ? window.location.origin : ""}/tools/${tool.slug}`;
    navigator.clipboard?.writeText(url);
    toast({ title: "Link copied", description: tool.name, variant: "success" });
  }

  function share() {
    const url = `${typeof window !== "undefined" ? window.location.origin : ""}/tools/${tool.slug}`;
    if (navigator.share) {
      navigator.share({ title: tool.name, url }).catch(() => {});
    } else {
      copyLink();
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.4) }}
      style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      className="group relative [transform-style:preserve-3d]"
    >
      <Link
        href={`/tools/${tool.slug}`}
        className="glass neon-border relative flex h-full flex-col rounded-2xl p-5 shadow-card transition-shadow"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 text-primary">
              <Terminal className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-base font-semibold text-white">{tool.name}</h3>
              <p className="text-xs text-slate-400">{tool.tagline}</p>
            </div>
          </div>
          <button
            onClick={(e) => handleAction(e, () => favorites.toggle(tool.slug))}
            aria-label="Toggle favorite"
            aria-pressed={isFav}
            className={cn(
              "shrink-0 rounded-lg p-1.5 transition-colors",
              isFav ? "text-red-400" : "text-slate-500 hover:text-red-400"
            )}
          >
            <Heart className={cn("h-4 w-4", isFav && "fill-current")} />
          </button>
        </div>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400 line-clamp-3">
          {tool.description}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {primaryCategory && <Badge>{primaryCategory.name}</Badge>}
          <span className="inline-flex items-center rounded-full border border-white/10 px-2.5 py-0.5 text-xs text-slate-400">
            {pricingLabel[tool.pricing]}
          </span>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-white/5 pt-4">
          <a
            href={tool.website}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
          >
            Visit Website <ExternalLink className="h-3 w-3" />
          </a>
          <div className="flex items-center gap-1">
            <button
              onClick={(e) => handleAction(e, () => bookmarks.toggle(tool.slug))}
              aria-label="Toggle bookmark"
              aria-pressed={isBookmarked}
              className={cn(
                "rounded-lg p-1.5 transition-colors",
                isBookmarked ? "text-secondary" : "text-slate-500 hover:text-secondary"
              )}
            >
              <Bookmark className={cn("h-3.5 w-3.5", isBookmarked && "fill-current")} />
            </button>
            <button
              onClick={(e) => handleAction(e, copyLink)}
              aria-label="Copy tool link"
              className="rounded-lg p-1.5 text-slate-500 hover:text-primary transition-colors"
            >
              <Link2 className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={(e) => handleAction(e, share)}
              aria-label="Share tool"
              className="rounded-lg p-1.5 text-slate-500 hover:text-primary transition-colors"
            >
              <Share2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
