import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, KeyRound, Layers3, ShieldCheck } from "lucide-react";
import { login } from "@/app/admin/login/actions";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Administrator sign in",
  robots: { index: false, follow: false },
};

type PageProps = {
  searchParams: Promise<{ error?: string }>;
};

const errorMessages: Record<string, string> = {
  missing: "Enter both your email address and password.",
  invalid: "We couldn't sign you in. Check your details and try again.",
  setup: "The site administrator still needs to add the Supabase project URL and publishable key.",
  "not-admin": "This account is signed in but does not have an AppShelf administrator or editor role.",
};

export default async function AdminLoginPage({ searchParams }: PageProps) {
  const { error } = await searchParams;
  const configured = isSupabaseConfigured();

  return (
    <section className="container-shell flex min-h-[70vh] items-center justify-center py-14">
      <div className="w-full max-w-md rounded-[30px] border border-slate-200 bg-white p-7 shadow-[0_24px_70px_rgba(30,38,80,0.08)] sm:p-9">
        <Link href="/" className="focus-ring inline-flex items-center gap-2 rounded-lg text-xs font-bold text-slate-400 hover:text-slate-900">
          <ArrowLeft size={14} /> Back to AppShelf
        </Link>

        <div className="mt-8 flex items-center gap-3">
          <span className="grid size-12 place-items-center rounded-2xl bg-indigo-50 text-[#5556df]">
            <Layers3 size={23} />
          </span>
          <div>
            <p className="text-sm font-black tracking-tight text-slate-950">AppShelf</p>
            <p className="text-xs text-slate-400">Private administrator access</p>
          </div>
        </div>

        <h1 className="mt-8 text-3xl font-black tracking-[-0.06em] text-slate-950">Welcome back.</h1>
        <p className="mt-2 text-sm leading-6 text-slate-500">Sign in with the Supabase user account assigned to your AppShelf admin profile.</p>

        {error && errorMessages[error] ? (
          <div role="alert" className="mt-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-6 text-rose-800">
            {errorMessages[error]}
          </div>
        ) : null}

        {!configured ? (
          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4">
            <p className="flex items-center gap-2 text-sm font-extrabold text-amber-900"><KeyRound size={16} /> Supabase connection needed</p>
            <p className="mt-2 text-xs leading-5 text-amber-800">Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY to the deployment environment before signing in.</p>
          </div>
        ) : (
          <form action={login} className="mt-7 space-y-4">
            <div>
              <label htmlFor="email" className="mb-2 block text-xs font-bold text-slate-700">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="username"
                required
                placeholder="you@example.com"
                className="focus-ring h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-300 focus:bg-white"
              />
            </div>
            <div>
              <label htmlFor="password" className="mb-2 block text-xs font-bold text-slate-700">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                placeholder="Your password"
                className="focus-ring h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-300 focus:bg-white"
              />
            </div>
            <button type="submit" className="focus-ring flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#5556df] px-5 text-sm font-extrabold text-white shadow-lg shadow-indigo-200/60 transition hover:bg-[#4546c8]">
              <ShieldCheck size={17} /> Sign in securely
            </button>
          </form>
        )}

        <p className="mt-6 text-center text-[11px] leading-5 text-slate-400">Administrator accounts are created and authorized privately. Public sign-up is disabled.</p>
      </div>
    </section>
  );
}
