import Link from "next/link";
import { Layers3 } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-slate-200 bg-white">
      <div className="container-shell flex flex-col gap-8 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link href="/" className="inline-flex items-center gap-2 text-lg font-black tracking-[-0.05em]">
            <span className="grid size-8 place-items-center rounded-xl bg-[#5556df] text-white">
              <Layers3 size={17} />
            </span>
            App<span className="text-[#5556df]">Shelf</span>
          </Link>
          <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
            A considered home for discovering useful Android apps.
          </p>
        </div>
        <div className="flex flex-wrap gap-6 text-sm font-semibold text-slate-500">
          <Link className="hover:text-slate-950" href="/apps">Explore apps</Link>
          <Link className="hover:text-slate-950" href="/#about">About</Link>
        </div>
        <p className="text-xs text-slate-400">© {new Date().getFullYear()} AppShelf. All rights reserved.</p>
      </div>
    </footer>
  );
}
