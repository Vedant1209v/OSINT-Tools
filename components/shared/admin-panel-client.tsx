"use client";

import { useState } from "react";
import {
  LayoutGrid, PlusCircle, FolderKanban, BarChart3, Users2,
  FileWarning, Settings, Pencil, Trash2, Search,
} from "lucide-react";
import { tools } from "@/data/tools";
import { categories } from "@/data/categories";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const tabs = [
  { id: "tools", label: "Tools", icon: LayoutGrid },
  { id: "categories", label: "Categories", icon: FolderKanban },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "users", label: "Users", icon: Users2 },
  { id: "reports", label: "Reports", icon: FileWarning },
  { id: "settings", label: "Settings", icon: Settings },
] as const;

type TabId = (typeof tabs)[number]["id"];

export function AdminPanelClient() {
  const [activeTab, setActiveTab] = useState<TabId>("tools");
  const [search, setSearch] = useState("");
  const { toast } = useToast();

  const filteredTools = tools.filter((t) => t.name.toLowerCase().includes(search.toLowerCase()));

  function notImplemented(action: string) {
    toast({ title: `${action} (UI demo)`, description: "This panel is UI-only in this build.", variant: "default" });
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-white">Admin Panel</h1>
          <p className="mt-1 text-sm text-slate-400">UI-only demo — no data is persisted.</p>
        </div>
        <Button onClick={() => notImplemented("Add Tool")}>
          <PlusCircle className="h-4 w-4" /> Add Tool
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
        <nav className="glass flex gap-1 overflow-x-auto rounded-2xl p-2 lg:flex-col lg:overflow-visible">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex shrink-0 items-center gap-2 rounded-lg px-3 py-2.5 text-sm transition-colors lg:w-full",
                activeTab === tab.id ? "bg-primary/15 text-primary" : "text-slate-400 hover:bg-white/5 hover:text-white"
              )}
            >
              <tab.icon className="h-4 w-4" /> {tab.label}
            </button>
          ))}
        </nav>

        <div className="glass rounded-2xl p-5">
          {activeTab === "tools" && (
            <div>
              <div className="mb-4 flex items-center gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search tools to manage..."
                    className="w-full rounded-lg border border-white/10 bg-surface/60 py-2 pl-9 pr-3 text-sm text-white outline-none focus:border-primary/50"
                  />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-xs uppercase text-slate-500">
                      <th className="py-2 pr-4">Name</th>
                      <th className="py-2 pr-4">Category</th>
                      <th className="py-2 pr-4">Pricing</th>
                      <th className="py-2 pr-4">Popularity</th>
                      <th className="py-2 pr-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTools.slice(0, 15).map((t) => (
                      <tr key={t.id} className="border-b border-white/5">
                        <td className="py-2.5 pr-4 text-slate-200">{t.name}</td>
                        <td className="py-2.5 pr-4 capitalize text-slate-400">{t.categories[0].replace("-", " ")}</td>
                        <td className="py-2.5 pr-4 capitalize text-slate-400">{t.pricing}</td>
                        <td className="py-2.5 pr-4 text-slate-400">{t.popularity}</td>
                        <td className="py-2.5 pr-4 text-right">
                          <button onClick={() => notImplemented("Edit Tool")} className="mr-2 rounded p-1.5 text-slate-400 hover:text-primary">
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button onClick={() => notImplemented("Delete Tool")} className="rounded p-1.5 text-slate-400 hover:text-red-400">
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "categories" && (
            <div className="grid gap-3 sm:grid-cols-2">
              {categories.map((c) => (
                <div key={c.slug} className="flex items-center justify-between rounded-lg border border-white/10 px-4 py-3">
                  <span className="text-sm text-slate-200">{c.name}</span>
                  <div className="flex gap-2">
                    <button onClick={() => notImplemented("Edit Category")} className="text-slate-400 hover:text-primary"><Pencil className="h-3.5 w-3.5" /></button>
                    <button onClick={() => notImplemented("Delete Category")} className="text-slate-400 hover:text-red-400"><Trash2 className="h-3.5 w-3.5" /></button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "analytics" && (
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { label: "Page views (30d)", value: "128,402" },
                { label: "New tool clicks", value: "9,214" },
                { label: "Avg. session", value: "3m 42s" },
              ].map((s) => (
                <div key={s.label} className="rounded-xl border border-white/10 p-5">
                  <p className="text-xs text-slate-500">{s.label}</p>
                  <p className="mt-1 text-2xl font-bold text-white">{s.value}</p>
                </div>
              ))}
              <p className="col-span-full text-xs text-slate-500">Full analytics charts would render here in a production build.</p>
            </div>
          )}

          {activeTab === "users" && (
            <div className="space-y-2">
              {["Elena Vasquez", "Marcus Webb", "Sana Malik", "Owen Park"].map((name) => (
                <div key={name} className="flex items-center justify-between rounded-lg border border-white/10 px-4 py-3">
                  <span className="text-sm text-slate-200">{name}</span>
                  <span className="rounded-full border border-white/10 px-2 py-0.5 text-xs text-slate-400">Admin</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === "reports" && (
            <div className="space-y-2">
              {["Broken link reported on Nmap page", "Outdated pricing info on Burp Suite", "Duplicate listing suggestion"].map((r, i) => (
                <div key={i} className="flex items-center justify-between rounded-lg border border-white/10 px-4 py-3">
                  <span className="text-sm text-slate-200">{r}</span>
                  <button onClick={() => notImplemented("Resolve report")} className="text-xs text-primary hover:underline">Resolve</button>
                </div>
              ))}
            </div>
          )}

          {activeTab === "settings" && (
            <div className="max-w-md space-y-4">
              <div>
                <label className="mb-1.5 block text-sm text-slate-300">Site name</label>
                <input defaultValue="OSINTHub" className="w-full rounded-lg border border-white/10 bg-surface/60 px-4 py-2 text-sm text-white outline-none focus:border-primary/50" />
              </div>
              <div>
                <label className="mb-1.5 block text-sm text-slate-300">Support email</label>
                <input defaultValue="hello@osinthub.example.com" className="w-full rounded-lg border border-white/10 bg-surface/60 px-4 py-2 text-sm text-white outline-none focus:border-primary/50" />
              </div>
              <Button onClick={() => notImplemented("Save settings")}>Save Settings</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
