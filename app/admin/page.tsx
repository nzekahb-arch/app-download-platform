import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, LockKeyhole, Settings2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Admin setup",
  robots: { index: false, follow: false },
};

export default function AdminSetupPage() {
  return (
    <section className="container-shell flex min-h-[70vh] items-center justify-center py-16">
      <div className="w-full max-w-xl rounded-[30px] border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-10">
        <span className="mx-auto grid size-16 place-items-center rounded-[22px] bg-indigo-50 text-[#5556df]">
          <LockKeyhole size={27} />
        </span>
        <p className="eyebrow mt-6">Private workspace</p>
        <h1 className="mt-3 text-3xl font-black tracking-[-0.06em] text-slate-950">Admin is being set up.</h1>
        <p className="mt-4 text-sm leading-7 text-slate-500">
          The management dashboard will be enabled after secure administrator authentication and database permissions are configured. No public sign-in or upload controls are exposed at this stage.
        </p>
        <div className="mt-7 rounded-2xl bg-slate-50 p-5 text-left">
          <p className="flex items-center gap-2 text-sm font-extrabold text-slate-800"><Settings2 size={17} className="text-[#5556df]" /> Next setup steps</p>
          <ol className="mt-3 space-y-2.5 pl-5 text-sm leading-6 text-slate-500">
            <li>Connect the Supabase project and database.</li>
            <li>Set up an administrator account and access policies.</li>
            <li>Connect private APK storage and secure upload validation.</li>
          </ol>
        </div>
        <Link href="/" className="focus-ring mt-7 inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white hover:bg-[#5556df]">
          <ArrowLeft size={16} /> Back to AppShelf
        </Link>
      </div>
    </section>
  );
}
