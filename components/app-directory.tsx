"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, Sparkles } from "lucide-react";
import { AppCard } from "@/components/app-card";
import type { AppRecord } from "@/lib/apps";

export function AppDirectory({ apps }: { apps: AppRecord[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All apps");

  const categories = useMemo(
    () => ["All apps", ...Array.from(new Set(apps.map((app) => app.category)))],
    [apps],
  );

  const filteredApps = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return apps.filter((app) => {
      const matchesCategory = category === "All apps" || app.category === category;
      const matchesQuery =
        !normalized ||
        [app.name, app.category, app.summary].some((value) => value.toLowerCase().includes(normalized));
      return matchesCategory && matchesQuery;
    });
  }, [apps, category, query]);

  return (
    <div>
      <div className="flex flex-col gap-4 rounded-[24px] border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:p-5">
        <label className="relative block flex-1">
          <span className="sr-only">Search apps</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by app name or category..."
            className="focus-ring h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-300 focus:bg-white"
          />
        </label>
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          <SlidersHorizontal size={17} className="shrink-0 text-slate-400" />
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={`focus-ring shrink-0 rounded-full px-4 py-2.5 text-xs font-bold transition ${category === item ? "bg-slate-950 text-white" : "bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-700"}`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-500">
          {filteredApps.length} {filteredApps.length === 1 ? "application" : "applications"}
        </p>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400">
          <Sparkles size={14} /> Curated for Android
        </span>
      </div>

      {filteredApps.length > 0 ? (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredApps.map((app) => <AppCard key={app.slug} app={app} />)}
        </div>
      ) : (
        <div className="mt-4 rounded-[24px] border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <div className="mx-auto grid size-12 place-items-center rounded-2xl bg-indigo-50 text-[#5556df]">
            <Search size={21} />
          </div>
          <h2 className="mt-4 text-lg font-extrabold text-slate-900">No apps found</h2>
          <p className="mt-2 text-sm text-slate-500">Try another search term or choose a different category.</p>
          <button
            onClick={() => { setQuery(""); setCategory("All apps"); }}
            className="focus-ring mt-5 rounded-full bg-slate-950 px-5 py-2.5 text-sm font-bold text-white hover:bg-[#5556df]"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
