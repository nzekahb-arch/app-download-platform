import type { Metadata } from "next";
import { AppDirectory } from "@/components/app-directory";
import { apps } from "@/lib/apps";

export const metadata: Metadata = {
  title: "Explore apps",
  description: "Browse and discover the applications available on AppShelf.",
};

export default function AppsPage() {
  return (
    <section className="container-shell min-h-[62vh] py-16 sm:py-20">
      <div className="max-w-2xl">
        <p className="eyebrow">The collection</p>
        <h1 className="mt-3 text-4xl font-black tracking-[-0.07em] text-slate-950 sm:text-5xl">Explore apps.</h1>
        <p className="mt-4 text-base leading-8 text-slate-500">
          Take a closer look at the apps on AppShelf. Search by name, browse by category, and open any listing for the details.
        </p>
      </div>
      <div className="mt-10">
        <AppDirectory apps={apps} />
      </div>
    </section>
  );
}
