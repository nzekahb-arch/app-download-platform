import Link from "next/link";
import { ArrowUpRight, Layers3 } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
      <div className="container-shell flex h-[76px] items-center justify-between">
        <Link href="/" className="focus-ring flex items-center gap-3 rounded-xl" aria-label="AppShelf home">
          <span className="grid size-10 place-items-center rounded-[14px] bg-[#5556df] text-white shadow-lg shadow-indigo-200/70">
            <Layers3 size={21} strokeWidth={2.3} />
          </span>
          <span className="text-[1.2rem] font-black tracking-[-0.06em] text-slate-950">
            App<span className="text-[#5556df]">Shelf</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-9 text-[0.9rem] font-semibold text-slate-600 md:flex" aria-label="Main navigation">
          <Link className="transition hover:text-[#5556df]" href="/apps">Explore apps</Link>
          <Link className="transition hover:text-[#5556df]" href="/#about">About</Link>
        </nav>

        <Link
          href="/apps"
          className="focus-ring inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-[#5556df]"
        >
          Browse apps <ArrowUpRight size={16} />
        </Link>
      </div>
    </header>
  );
}
