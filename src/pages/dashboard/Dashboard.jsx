import {
  Activity,
  ArrowUpRight,
  Building2,
  ClipboardCheck,
  Plane,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const overviewCards = [
  { label: "Scheduled Flights", value: "—", note: "Flight module not connected", icon: Plane, tone: "blue" },
  { label: "Active Aircraft", value: "—", note: "Fleet module not connected", icon: Activity, tone: "violet" },
  { label: "Crew Members", value: "—", note: "Crew module not connected", icon: Users, tone: "amber" },
  { label: "Open Maintenance", value: "—", note: "Maintenance module not connected", icon: Wrench, tone: "rose" },
];

const toneClasses = {
  blue: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  violet: "bg-violet-50 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300",
  amber: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  rose: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

export default function Dashboard() {
  const { user } = useAuth();
  const name = user?.first_name || user?.username || "Team Member";
  const today = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date());

  return (
    <div className="space-y-7">
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-blue-950 to-blue-800 p-6 text-white shadow-lg shadow-blue-950/10 sm:p-8">
        <div className="pointer-events-none absolute -right-12 -top-24 size-72 rounded-full border-[36px] border-white/5" />
        <div className="pointer-events-none absolute -bottom-32 right-40 size-64 rounded-full border-[28px] border-white/5" />
        <div className="relative max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-blue-100">
            <span className="size-1.5 rounded-full bg-emerald-400" /> OPERATIONS OVERVIEW
          </div>
          <p className="text-sm text-blue-100">{today}</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">Welcome back, {name}</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100/80">
            Your airline operations workspace is ready. Manage airport facilities and monitor operational modules from one place.
          </p>
        </div>
        <div className="relative mt-6 flex flex-wrap gap-3">
          <div className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-xs font-medium text-blue-50">
            <ShieldCheck size={15} /> Secure workspace
          </div>
          <div className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-xs font-medium text-blue-50">
            <Building2 size={15} /> Airport management ready
          </div>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Operations snapshot</h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Summary metrics will appear as each module is connected.</p>
          </div>
          <span className="hidden items-center gap-1 text-xs font-medium text-slate-400 sm:inline-flex"><Activity size={14} /> Live data pending</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {overviewCards.map(({ label, value, note, icon: Icon, tone }) => (
            <article key={label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-900/[0.02] dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{label}</p>
                  <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">{value}</p>
                </div>
                <div className={`rounded-xl p-2.5 ${toneClasses[tone]}`}><Icon size={19} /></div>
              </div>
              <p className="mt-4 border-t border-slate-100 pt-3 text-[11px] text-slate-400 dark:border-slate-800">{note}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.35fr_1fr]">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Module readiness</h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Current development progress</p>
            </div>
            <ClipboardCheck className="text-slate-400" size={20} />
          </div>
          <div className="mt-5 space-y-4">
            <div>
              <div className="mb-2 flex items-center justify-between text-xs"><span className="font-semibold text-slate-700 dark:text-slate-200">Authentication & access</span><span className="font-semibold text-emerald-600">Completed</span></div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full w-full rounded-full bg-emerald-500" /></div>
            </div>
            <div>
              <div className="mb-2 flex items-center justify-between text-xs"><span className="font-semibold text-slate-700 dark:text-slate-200">Airport management backend</span><span className="font-semibold text-emerald-600">Completed</span></div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full w-full rounded-full bg-emerald-500" /></div>
            </div>
            <div>
              <div className="mb-2 flex items-center justify-between text-xs"><span className="font-semibold text-slate-700 dark:text-slate-200">Airport management frontend</span><span className="font-semibold text-blue-600 dark:text-blue-400">In progress</span></div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-2 w-1/4 rounded-full bg-blue-600" /></div>
            </div>
          </div>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <div className="flex items-center gap-2"><div className="rounded-lg bg-blue-50 p-2 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300"><Building2 size={18} /></div><h3 className="text-sm font-bold text-slate-900 dark:text-white">Airport management</h3></div>
          <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">The backend APIs for airports, terminals and gates are ready. The frontend screens and API integration are the next development tasks.</p>
          <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
            <span className="text-xs font-medium text-slate-400">3 resources planned</span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400">Frontend next <ArrowUpRight size={14} /></span>
          </div>
        </article>
      </section>
    </div>
  );
}
