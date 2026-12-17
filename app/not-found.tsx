import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <section className="container-shell flex min-h-[60vh] items-center justify-center py-16">
      <div className="max-w-md text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-indigo-50 text-[#5556df]"><SearchX size={25} /></span>
        <p className="eyebrow mt-5">404 — Not found</p>
        <h1 className="mt-2 text-3xl font-black tracking-[-0.06em] text-slate-950">We couldn’t find that page.</h1>
        <p className="mt-3 text-sm leading-7 text-slate-500">The page may have moved, or the address may be incorrect.</p>
        <Link href="/" className="focus-ring mt-6 inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white hover:bg-[#5556df]"><ArrowLeft size={16} /> Go home</Link>
      </div>
    </section>
  );
}
