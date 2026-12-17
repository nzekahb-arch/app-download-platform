import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight, BadgeCheck, Download, Search, ShieldCheck, Sparkles, Smartphone, WandSparkles } from "lucide-react";
import { AppCard } from "@/components/app-card";
import { apps } from "@/lib/apps";

export default function HomePage() {
  const featured = apps.slice(0, 3);

  return (
    <>
      <section className="hero-grid hero-glow relative overflow-hidden border-b border-slate-200/70">
        <div className="container-shell relative grid min-h-[620px] items-center gap-14 py-20 lg:grid-cols-[1.08fr_.92fr] lg:py-24">
          <div className="max-w-[650px]">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-4 py-2 text-xs font-bold text-[#5556df] shadow-sm">
              <Sparkles size={14} /> A better place for your Android apps
            </div>
            <h1 className="text-balance mt-7 text-[3.25rem] leading-[1.04] font-black tracking-[-0.075em] text-slate-950 sm:text-6xl lg:text-[4.45rem]">
              Good apps deserve a <span className="bg-gradient-to-r from-[#5556df] to-[#8d63dd] bg-clip-text text-transparent">better home.</span>
            </h1>
            <p className="mt-7 max-w-[540px] text-lg leading-8 text-slate-600">
              Discover useful Android apps, get to know what makes them special, and find their downloads in one simple place.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/apps" className="focus-ring inline-flex items-center justify-center gap-2 rounded-full bg-[#5556df] px-7 py-4 text-sm font-extrabold text-white shadow-xl shadow-indigo-200/70 transition hover:-translate-y-0.5 hover:bg-[#4546c8]">
                Explore the apps <ArrowUpRight size={17} />
              </Link>
              <a href="#about" className="focus-ring inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white/80 px-7 py-4 text-sm font-bold text-slate-700 transition hover:border-indigo-200 hover:text-[#5556df]">
                How it works <ArrowDownRight size={17} />
              </a>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-slate-200/80 pt-6 text-xs font-semibold text-slate-500">
              <span className="inline-flex items-center gap-2"><ShieldCheck size={16} className="text-emerald-600" /> Clear app information</span>
              <span className="inline-flex items-center gap-2"><Smartphone size={16} className="text-[#5556df]" /> Android focused</span>
              <span className="inline-flex items-center gap-2"><BadgeCheck size={16} className="text-amber-500" /> Releases explained</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -inset-8 rounded-[50px] bg-gradient-to-br from-indigo-200/50 via-purple-100/40 to-teal-100/50 blur-2xl" />
            <div className="soft-shadow relative rounded-[34px] border border-white bg-white/90 p-5 backdrop-blur-xl sm:p-7">
              <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                <div>
                  <p className="text-sm font-extrabold text-slate-950">Your app collection</p>
                  <p className="mt-1 text-xs text-slate-400">A little something for every day</p>
                </div>
                <span className="grid size-10 place-items-center rounded-2xl bg-indigo-50 text-[#5556df]"><LayersGlyph /></span>
              </div>
              <div className="mt-5 space-y-3">
                {featured.length > 0 ? featured.map((app, index) => (
                  <div key={app.slug} className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4">
                    <div className={`app-icon !size-12 !rounded-2xl text-lg ${app.iconClass}`}>{app.iconText}</div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-extrabold text-slate-900">{app.name}</p>
                      <p className="mt-1 truncate text-xs text-slate-400">{app.category}</p>
                    </div>
                    <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-bold text-amber-700">Soon</span>
                  </div>
                )) : (
                  <div className="rounded-2xl bg-slate-50 p-6 text-center text-sm text-slate-500">Your first apps will appear here.</div>
                )}
              </div>
              <Link href="/apps" className="mt-5 flex items-center justify-between rounded-2xl bg-slate-950 px-5 py-4 text-sm font-bold text-white transition hover:bg-[#5556df]">
                Browse the collection <ArrowRight size={17} />
              </Link>
              <div className="mt-5 flex items-center justify-center gap-2 text-[11px] font-semibold text-slate-400">
                <span className="size-1.5 rounded-full bg-emerald-500" /> New releases will be listed as they become available
              </div>
            </div>
            <div className="absolute -bottom-7 -left-7 hidden items-center gap-3 rounded-2xl border border-white bg-white px-4 py-3 shadow-xl sm:flex">
              <span className="grid size-9 place-items-center rounded-xl bg-emerald-50 text-emerald-600"><Download size={17} /></span>
              <span><span className="block text-xs font-extrabold text-slate-900">Simple downloads</span><span className="mt-0.5 block text-[10px] text-slate-400">When a release is ready</span></span>
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell py-20 sm:py-24">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Start exploring</p>
            <h2 className="mt-3 text-3xl font-black tracking-[-0.06em] text-slate-950 sm:text-4xl">A growing shelf of apps.</h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500">Every app gets its own space for details, screenshots, release information and downloads.</p>
          </div>
          <Link href="/apps" className="inline-flex items-center gap-2 text-sm font-extrabold text-[#5556df] hover:text-[#4546c8]">See all apps <ArrowUpRight size={17} /></Link>
        </div>
        {featured.length > 0 ? (
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((app) => <AppCard key={app.slug} app={app} />)}
          </div>
        ) : (
          <div className="mt-9 rounded-[26px] border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <Smartphone className="mx-auto text-slate-300" size={28} />
            <p className="mt-3 font-bold text-slate-700">Your app collection starts here.</p>
          </div>
        )}
      </section>

      <section id="about" className="container-shell pb-20 sm:pb-24">
        <div className="overflow-hidden rounded-[32px] bg-slate-950 px-7 py-10 text-white sm:px-12 sm:py-14">
          <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-indigo-300">Built around clarity</p>
              <h2 className="mt-4 text-3xl font-black tracking-[-0.06em] sm:text-4xl">Find the app. Know what you’re getting.</h2>
              <p className="mt-4 text-sm leading-7 text-slate-300">We want app discovery to feel straightforward: useful details up front, release information that makes sense, and a clear path to the download when it’s ready.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <ValueTile icon={<Search size={18} />} title="Easy discovery" text="Search and browse apps by category." />
              <ValueTile icon={<ShieldCheck size={18} />} title="Useful details" text="Understand an app before installing." />
              <ValueTile icon={<Download size={18} />} title="Clear releases" text="See version and release information." />
              <ValueTile icon={<WandSparkles size={18} />} title="Always growing" text="New applications can be added over time." />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ValueTile({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5">
      <span className="grid size-9 place-items-center rounded-xl bg-white/10 text-indigo-200">{icon}</span>
      <h3 className="mt-4 text-sm font-extrabold">{title}</h3>
      <p className="mt-1.5 text-xs leading-5 text-slate-400">{text}</p>
    </div>
  );
}

function LayersGlyph() {
  return <span className="text-base font-black tracking-tighter">AS</span>;
}
