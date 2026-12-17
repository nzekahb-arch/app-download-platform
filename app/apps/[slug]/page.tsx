import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, Clock3, Download, Info, ShieldCheck, Smartphone } from "lucide-react";
import { apps, getAppBySlug } from "@/lib/apps";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return apps.map((app) => ({ slug: app.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const app = getAppBySlug(slug);
  if (!app) return { title: "App not found" };
  return {
    title: app.name,
    description: app.summary,
  };
}

export default async function AppDetailsPage({ params }: PageProps) {
  const { slug } = await params;
  const app = getAppBySlug(slug);
  if (!app) notFound();

  const isAvailable = app.status === "available";

  return (
    <section className="container-shell min-h-[65vh] py-12 sm:py-16">
      <Link href="/apps" className="focus-ring inline-flex items-center gap-2 rounded-lg text-sm font-bold text-slate-500 transition hover:text-[#5556df]">
        <ArrowLeft size={16} /> Back to all apps
      </Link>

      <div className="mt-8 overflow-hidden rounded-[32px] border border-slate-200 bg-white">
        <div className={`bg-gradient-to-br ${app.accentClass} px-6 py-10 sm:px-10 sm:py-14`}>
          <div className="flex flex-col gap-7 sm:flex-row sm:items-center">
            <div className={`app-icon !size-24 !rounded-[28px] text-4xl shadow-xl ${app.iconClass}`}>{app.iconText}</div>
            <div className="min-w-0 flex-1">
              <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#5556df]">{app.category}</span>
              <h1 className="mt-2 text-4xl font-black tracking-[-0.07em] text-slate-950 sm:text-5xl">{app.name}</h1>
              <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">{app.summary}</p>
            </div>
            <span className={`inline-flex shrink-0 items-center gap-2 self-start rounded-full px-4 py-2 text-xs font-extrabold sm:self-center ${isAvailable ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>
              {isAvailable ? <Check size={15} /> : <Clock3 size={15} />}
              {isAvailable ? "Available" : "Coming soon"}
            </span>
          </div>
        </div>

        <div className="grid gap-10 px-6 py-8 sm:px-10 sm:py-10 lg:grid-cols-[1.2fr_.8fr]">
          <div>
            <h2 className="text-xl font-extrabold tracking-[-0.04em] text-slate-950">About this app</h2>
            <p className="mt-4 whitespace-pre-line text-sm leading-8 text-slate-600">{app.description}</p>

            <h2 className="mt-9 text-xl font-extrabold tracking-[-0.04em] text-slate-950">What to expect</h2>
            <ul className="mt-4 space-y-3">
              {app.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-600"><Check size={13} /></span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <aside className="h-fit rounded-[24px] border border-slate-200 bg-slate-50 p-5 sm:p-6">
            <h2 className="font-extrabold text-slate-950">App information</h2>
            <div className="mt-5 space-y-4">
              <InfoRow icon={<Smartphone size={16} />} label="Platform" value={app.platform} />
              <InfoRow icon={<Info size={16} />} label="Category" value={app.category} />
              <InfoRow icon={<Clock3 size={16} />} label="Release" value={app.versionLabel} />
              <InfoRow icon={<ShieldCheck size={16} />} label="Listing status" value={isAvailable ? "Published" : "Preparing"} />
            </div>
            <div className="mt-6 border-t border-slate-200 pt-5">
              {isAvailable ? (
                <button disabled className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-slate-200 px-5 py-3.5 text-sm font-extrabold text-slate-500">
                  <Download size={16} /> Download details pending
                </button>
              ) : (
                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
                  <p className="text-sm font-extrabold text-amber-900">This app is not published yet.</p>
                  <p className="mt-1.5 text-xs leading-5 text-amber-800">We’ll add the verified release and download details here when they’re ready.</p>
                </div>
              )}
              <p className="mt-4 text-center text-[11px] leading-5 text-slate-400">Only install Android apps from sources you trust.</p>
            </div>
          </aside>
        </div>
      </div>

      <Link href="/apps" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#5556df] hover:text-[#4546c8]">
        Discover more apps <ArrowUpRight size={16} />
      </Link>
    </section>
  );
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid size-9 place-items-center rounded-xl bg-white text-slate-500 shadow-sm">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-[11px] font-semibold text-slate-400">{label}</span>
        <span className="mt-0.5 block text-sm font-bold text-slate-800">{value}</span>
      </span>
    </div>
  );
}
