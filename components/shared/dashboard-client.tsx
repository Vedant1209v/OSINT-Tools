"use client";

import Link from "next/link";
import { useMemo } from "react";
import {
  Heart, Bookmark, Clock, TrendingUp, Rocket, Search, Pin,
  BarChart3, Activity,
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from "recharts";
import { tools, getToolBySlug, getTrendingTools } from "@/data/tools";
import { categories } from "@/data/categories";
import {
  useFavorites, useBookmarks, useRecentlyViewed, usePinned, useSearchHistory,
} from "@/hooks/use-tool-collections";
import { ToolCard } from "@/components/tools/tool-card";
import { Section, Eyebrow } from "@/components/ui/primitives";

function DashboardCard({ title, icon: Icon, children, empty }: { title: string; icon: any; children: React.ReactNode; empty?: boolean }) {
  return (
    <div className="glass rounded-2xl p-5">
      <div className="mb-4 flex items-center gap-2">
        <Icon className="h-4 w-4 text-primary" />
        <h3 className="font-display text-sm font-semibold text-white">{title}</h3>
      </div>
      {empty ? <p className="text-xs text-slate-500">Nothing here yet — browse tools to fill this in.</p> : children}
    </div>
  );
}

function ToolChip({ slug }: { slug: string }) {
  const tool = getToolBySlug(slug);
  if (!tool) return null;
  return (
    <Link href={`/tools/${slug}`} className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-primary">
      {tool.name}
      <span className="text-xs text-slate-500">{tool.pricing}</span>
    </Link>
  );
}

export function DashboardClient() {
  const favorites = useFavorites();
  const bookmarks = useBookmarks();
  const recents = useRecentlyViewed();
  const pinned = usePinned();
  const searchHistory = useSearchHistory();
  const trending = useMemo(() => getTrendingTools(4), []);

  const categoryChartData = useMemo(
    () =>
      categories
        .map((c) => ({
          name: c.name.length > 10 ? c.name.slice(0, 10) + "…" : c.name,
          tools: tools.filter((t) => t.categories.includes(c.slug)).length,
        }))
        .sort((a, b) => b.tools - a.tools)
        .slice(0, 8),
    []
  );

  const activity = useMemo(() => {
    const events: { label: string; time: string }[] = [];
    recents.items.slice(0, 5).forEach((slug) => {
      const t = getToolBySlug(slug);
      if (t) events.push({ label: `Viewed ${t.name}`, time: "recently" });
    });
    favorites.items.slice(0, 3).forEach((slug) => {
      const t = getToolBySlug(slug);
      if (t) events.push({ label: `Favorited ${t.name}`, time: "recently" });
    });
    return events.slice(0, 6);
  }, [recents.items, favorites.items]);

  return (
    <Section>
      <div className="mb-10">
        <Eyebrow>Your workspace</Eyebrow>
        <h1 className="font-display text-4xl font-bold text-white">Dashboard</h1>
        <p className="mt-2 text-slate-400">
          Favorites, bookmarks, and activity are stored locally in your browser for this demo.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <DashboardCard title="Favorite Tools" icon={Heart} empty={favorites.items.length === 0}>
          <div className="space-y-1">{favorites.items.slice(0, 6).map((s) => <ToolChip key={s} slug={s} />)}</div>
        </DashboardCard>

        <DashboardCard title="Bookmarks" icon={Bookmark} empty={bookmarks.items.length === 0}>
          <div className="space-y-1">{bookmarks.items.slice(0, 6).map((s) => <ToolChip key={s} slug={s} />)}</div>
        </DashboardCard>

        <DashboardCard title="Recently Viewed" icon={Clock} empty={recents.items.length === 0}>
          <div className="space-y-1">{recents.items.slice(0, 6).map((s) => <ToolChip key={s} slug={s} />)}</div>
        </DashboardCard>

        <DashboardCard title="Pinned Tools" icon={Pin} empty={pinned.items.length === 0}>
          <div className="space-y-1">{pinned.items.slice(0, 6).map((s) => <ToolChip key={s} slug={s} />)}</div>
        </DashboardCard>

        <DashboardCard title="Search History" icon={Search} empty={searchHistory.items.length === 0}>
          <div className="flex flex-wrap gap-2">
            {searchHistory.items.slice(0, 8).map((q) => (
              <Link key={q} href={`/tools?q=${encodeURIComponent(q)}`} className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400 hover:border-primary/40 hover:text-primary">
                {q}
              </Link>
            ))}
          </div>
        </DashboardCard>

        <DashboardCard title="Quick Launch" icon={Rocket}>
          <div className="space-y-1">
            {trending.slice(0, 4).map((t) => (
              <a key={t.slug} href={t.website} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-primary">
                {t.name} →
              </a>
            ))}
          </div>
        </DashboardCard>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="glass rounded-2xl p-5">
          <div className="mb-4 flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-primary" />
            <h3 className="font-display text-sm font-semibold text-white">Tools per Category</h3>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
                <XAxis dataKey="name" tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: "#0F172A", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8 }} />
                <Bar dataKey="tools" fill="#00F5FF" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass rounded-2xl p-5">
          <div className="mb-4 flex items-center gap-2">
            <Activity className="h-4 w-4 text-secondary" />
            <h3 className="font-display text-sm font-semibold text-white">Recent Activity</h3>
          </div>
          {activity.length === 0 ? (
            <p className="text-xs text-slate-500">No activity yet — start exploring tools.</p>
          ) : (
            <ul className="space-y-3">
              {activity.map((a, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-slate-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                  {a.label}
                  <span className="ml-auto text-xs text-slate-500">{a.time}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="mt-10">
        <div className="mb-5 flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-primary" />
          <h2 className="font-display text-xl font-semibold text-white">Trending Right Now</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {trending.map((t, i) => <ToolCard key={t.id} tool={t} index={i} />)}
        </div>
      </div>
    </Section>
  );
}
