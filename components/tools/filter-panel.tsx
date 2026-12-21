"use client";

import { categories } from "@/data/categories";
import { cn } from "@/lib/utils";
import { Pricing, Difficulty } from "@/types";

export type SortOption = "popularity" | "newest" | "az";

export interface ToolFilters {
  categories: string[];
  pricing: Pricing[];
  difficulty: Difficulty[];
  sort: SortOption;
}

export const defaultFilters: ToolFilters = {
  categories: [],
  pricing: [],
  difficulty: [],
  sort: "popularity",
};

function toggleValue<T>(arr: T[], value: T): T[] {
  return arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value];
}

export function FilterPanel({
  filters,
  onChange,
}: {
  filters: ToolFilters;
  onChange: (f: ToolFilters) => void;
}) {
  const pricingOptions: Pricing[] = ["free", "freemium", "paid"];
  const difficultyOptions: Difficulty[] = ["beginner", "intermediate", "advanced"];

  return (
    <div className="glass sticky top-24 space-y-6 rounded-2xl p-5">
      <div>
        <h4 className="mb-3 text-sm font-semibold text-white">Sort by</h4>
        <div className="flex flex-col gap-1.5">
          {(
            [
              ["popularity", "Popularity"],
              ["newest", "Newest"],
              ["az", "A – Z"],
            ] as [SortOption, string][]
          ).map(([value, label]) => (
            <button
              key={value}
              onClick={() => onChange({ ...filters, sort: value })}
              className={cn(
                "rounded-lg px-3 py-1.5 text-left text-sm transition-colors",
                filters.sort === value
                  ? "bg-primary/15 text-primary"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-3 text-sm font-semibold text-white">Pricing</h4>
        <div className="flex flex-col gap-2">
          {pricingOptions.map((p) => (
            <label key={p} className="flex items-center gap-2 text-sm text-slate-400 hover:text-white cursor-pointer">
              <input
                type="checkbox"
                checked={filters.pricing.includes(p)}
                onChange={() => onChange({ ...filters, pricing: toggleValue(filters.pricing, p) })}
                className="h-4 w-4 rounded border-white/20 bg-transparent text-primary focus:ring-primary/40"
              />
              <span className="capitalize">{p}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-3 text-sm font-semibold text-white">Difficulty</h4>
        <div className="flex flex-col gap-2">
          {difficultyOptions.map((d) => (
            <label key={d} className="flex items-center gap-2 text-sm text-slate-400 hover:text-white cursor-pointer">
              <input
                type="checkbox"
                checked={filters.difficulty.includes(d)}
                onChange={() => onChange({ ...filters, difficulty: toggleValue(filters.difficulty, d) })}
                className="h-4 w-4 rounded border-white/20 bg-transparent text-primary focus:ring-primary/40"
              />
              <span className="capitalize">{d}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-3 text-sm font-semibold text-white">Category</h4>
        <div className="flex max-h-64 flex-col gap-2 overflow-y-auto pr-1">
          {categories.map((c) => (
            <label key={c.slug} className="flex items-center gap-2 text-sm text-slate-400 hover:text-white cursor-pointer">
              <input
                type="checkbox"
                checked={filters.categories.includes(c.slug)}
                onChange={() => onChange({ ...filters, categories: toggleValue(filters.categories, c.slug) })}
                className="h-4 w-4 rounded border-white/20 bg-transparent text-primary focus:ring-primary/40"
              />
              {c.name}
            </label>
          ))}
        </div>
      </div>

      {(filters.categories.length > 0 || filters.pricing.length > 0 || filters.difficulty.length > 0) && (
        <button
          onClick={() => onChange(defaultFilters)}
          className="w-full rounded-lg border border-white/10 py-2 text-sm text-slate-400 hover:border-primary/40 hover:text-primary"
        >
          Clear all filters
        </button>
      )}
    </div>
  );
}

export function applyFilters<T extends { categories: string[]; pricing: Pricing; difficulty: Difficulty; popularity: number; name: string; addedAt: string }>(
  items: T[],
  filters: ToolFilters
): T[] {
  let result = items.filter((item) => {
    if (filters.categories.length && !item.categories.some((c) => filters.categories.includes(c))) return false;
    if (filters.pricing.length && !filters.pricing.includes(item.pricing)) return false;
    if (filters.difficulty.length && !filters.difficulty.includes(item.difficulty)) return false;
    return true;
  });

  if (filters.sort === "popularity") result = result.sort((a, b) => b.popularity - a.popularity);
  if (filters.sort === "az") result = result.sort((a, b) => a.name.localeCompare(b.name));
  if (filters.sort === "newest") result = result.sort((a, b) => new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime());

  return result;
}
