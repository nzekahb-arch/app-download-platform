import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowUpRight, Boxes, Clock3, ExternalLink, Layers3, LogOut, ShieldCheck, Smartphone } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { logout } from "@/app/admin/login/actions";

export const dynamic = "force-dynamic";

type AppRow = {
  id: string;
  name: string;
  slug: string;
  category: string;
  status: "draft" | "published" | "archived";
  updated_at: string;
};

export default async function AdminDashboardPage() {
  if (!isSupabaseConfigured()) {
    redirect("/admin/login?error=setup");
  }

  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const claims = claimsData?.claims;
  const userId = claims?.sub;

  if (!userId || !claims) {
    redirect("/admin/login");
  }

  const { data: profile, error: profileError } = await supabase
    .from("admin_profiles")
    .select("role")
    .eq("id", userId)
    .maybeSingle();

  if (profileError) {
    return (
      <AdminMessage
        title="We couldn't verify your administrator profile."
        message="Please check that the AppShelf database migration ran successfully and that your account has an admin_profiles record."
      />
    );
  }

  if (!profile || !["admin", "editor"].includes(profile.role)) {
    redirect("/admin/login?error=not-admin");
  }

  const { data, error: appsError } = await supabase
    .from("apps")
    .select("id, name, slug, category, status, updated_at")
    .order("updated_at", { ascending: false })
    .limit(50);

  const appRows = (data ?? []) as AppRow[];
  const publishedCount = appRows.filter((app) => app.status === "published").length;
  const draftCount = appRows.filter((app) => app.status === "draft").length;
  const email = typeof claims.email === "string" ? claims.email : "AppShelf administrator";

  return (
    <section className="min-h-[75vh] bg-[#f7f8fc] py-10 sm:py-14">
      <div className="container-shell">
        <div className="flex flex-col gap-6 border-b border-slate-200 pb-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="eyebrow">Private workspace</p>
            <h1 className="mt-2 text-3xl font-black tracking-[-0.06em] text-slate-950 sm:text-4xl">Admin overview</h1>
            <p className="mt-2 text-sm text-slate-500">Signed in as {email} · {profile.role}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/apps" className="focus-ring inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 hover:border-indigo-200 hover:text-[#5556df]">
              View public site <ExternalLink size={15} />
            </Link>
            <form action={logout}>
              <button type="submit" className="focus-ring inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white hover:bg-[#5556df]">
                <LogOut size={15} /> Sign out
              </button>
            </form>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <StatCard icon={<Boxes size={19} />} label="Total apps" value={String(appRows.length)} helper="Apps in your catalogue" />
          <StatCard icon={<ShieldCheck size={19} />} label="Published" value={String(publishedCount)} helper="Visible to the public" />
          <StatCard icon={<Clock3 size={19} />} label="Drafts" value={String(draftCount)} helper="Still being prepared" />
        </div>

        <div className="mt-8 overflow-hidden rounded-[26px] border border-slate-200 bg-white">
          <div className="flex flex-col gap-3 border-b border-slate-100 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-extrabold tracking-tight text-slate-950">Your applications</h2>
              <p className="mt-1 text-xs text-slate-400">Manage the apps listed on the public platform.</p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-2 text-xs font-bold text-[#5556df]">
              <Smartphone size={14} /> App publishing tools are next
            </span>
          </div>

          {appsError ? (
            <div className="m-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
              We couldn&apos;t load app records. Check the database connection and table permissions.
            </div>
          ) : appRows.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-indigo-50 text-[#5556df]"><Layers3 size={22} /></span>
              <h3 className="mt-4 font-extrabold text-slate-900">Your catalogue is ready for its first app.</h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                Your database is connected. Next we’ll add the app editor and secure APK upload workflow so you can publish applications from here.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-left text-sm">
                <thead className="bg-slate-50 text-xs text-slate-400">
                  <tr><th className="px-6 py-4 font-bold">Application</th><th className="px-6 py-4 font-bold">Category</th><th className="px-6 py-4 font-bold">Status</th><th className="px-6 py-4 font-bold">Last updated</th></tr>
                </thead>
                <tbody>
                  {appRows.map((app) => (
                    <tr key={app.id} className="border-t border-slate-100">
                      <td className="px-6 py-4"><span className="font-bold text-slate-900">{app.name}</span><span className="mt-1 block text-xs text-slate-400">/{app.slug}</span></td>
                      <td className="px-6 py-4 text-slate-500">{app.category}</td>
                      <td className="px-6 py-4"><span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold capitalize text-slate-600">{app.status}</span></td>
                      <td className="px-6 py-4 text-slate-500">{new Date(app.updated_at).toLocaleDateString("en", { day: "numeric", month: "short", year: "numeric" })}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function StatCard({ icon, label, value, helper }: { icon: React.ReactNode; label: string; value: string; helper: string }) {
  return (
    <div className="rounded-[22px] border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-slate-500">{label}</span>
        <span className="grid size-9 place-items-center rounded-xl bg-indigo-50 text-[#5556df]">{icon}</span>
      </div>
      <p className="mt-5 text-3xl font-black tracking-[-0.06em] text-slate-950">{value}</p>
      <p className="mt-1 text-xs text-slate-400">{helper}</p>
    </div>
  );
}

function AdminMessage({ title, message }: { title: string; message: string }) {
  return (
    <section className="container-shell flex min-h-[65vh] items-center justify-center py-16">
      <div className="max-w-lg rounded-[26px] border border-amber-200 bg-amber-50 p-7 text-center">
        <h1 className="text-xl font-black text-amber-950">{title}</h1>
        <p className="mt-3 text-sm leading-6 text-amber-900">{message}</p>
        <Link href="/admin/login" className="mt-6 inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white">
          Return to sign in <ArrowUpRight size={15} />
        </Link>
      </div>
    </section>
  );
}
