"use client";

import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function SearchBar({
  value,
  onChange,
  placeholder = "Search tools by name, category, or tag...",
  className,
  size = "md",
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  className?: string;
  size?: "md" | "lg";
}) {
  return (
    <div className={cn("relative w-full", className)}>
      <Search className={cn("absolute left-4 top-1/2 -translate-y-1/2 text-slate-500", size === "lg" ? "h-5 w-5" : "h-4 w-4")} />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(
          "glass w-full rounded-xl border border-white/10 pl-11 pr-10 text-white placeholder:text-slate-500 outline-none focus:border-primary/50 focus:shadow-glow transition-all",
          size === "lg" ? "h-14 text-base" : "h-11 text-sm"
        )}
      />
      {value && (
        <button
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
