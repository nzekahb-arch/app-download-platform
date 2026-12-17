import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Clock3 } from "lucide-react";
import type { AppRecord } from "@/lib/apps";

export function AppCard({ app }: { app: AppRecord }) {
  const isAvailable = app.status === "available";

  return (
    <article className="group flex h-full flex-col rounded-[26px] border border-slate-200/80 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-[0_20px_55px_rgba(38,44,92,0.09)] sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div className={`app-icon ${app.iconClass}`}>{app.iconText}</div>
        <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.7rem] font-bold ${isAvailable ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
          {isAvailable ? <CheckCircle2 size={13} /> : <Clock3 size={13} />}
          {isAvailable ? "Available" : "Coming soon"}
        </span>
      </div>

      <div className="mt-7 flex-1">
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#6263d9]">{app.category}</p>
        <h3 className="mt-2 text-xl font-extrabold tracking-[-0.045em] text-slate-950">{app.name}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-500">{app.summary}</p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-xs font-medium text-slate-400">{app.platform}</span>
        <Link
          href={`/apps/${app.slug}`}
          className="focus-ring inline-flex items-center gap-1 rounded-lg text-sm font-bold text-slate-900 transition group-hover:text-[#5556df]"
        >
          View app <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  );
}
