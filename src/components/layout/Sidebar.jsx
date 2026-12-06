import { NavLink } from "react-router-dom";
import {
  Activity,
  Plane,
  LayoutDashboard,
  MapPinned,
  Building2,
  DoorOpen,
  Users,
  Wrench,
  ChevronLeft,
  ChevronRight,
  PlaneTakeoff,
  Globe,
} from "lucide-react";

const navigation = [
  { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard, available: true },
  { label: "Airports", to: "/airports", icon: MapPinned, available: true },
  { label: "Terminals", to: "/terminals", icon: Building2, available: true },
  { label: "Gates", to: "/gates", icon: DoorOpen, available: true },
  { label: "Routes", to: "/routes", icon: Globe, available: true },
  { label: "Aircraft Models", to: "/aircraft-models", icon: Plane, available: true },
  { label: "Aircraft", to: "/aircraft", icon: PlaneTakeoff, available: true },
  { label: "Flight Management", to: "/flights", icon: PlaneTakeoff, available: true },
  { label: "Flight Dashboard", to: "/flight-dashboard", icon: Plane, available: true },
  { label: "Crew", to: "/crew", icon: Users, available: false },
  { label: "Maintenance", to: "/maintenance", icon: Wrench, available: false },
];

export default function Sidebar({ collapsed, onToggle }) {
  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 flex flex-col border-r border-slate-200 bg-white transition-[width] duration-200 dark:border-slate-800 dark:bg-slate-950 ${collapsed ? "w-[76px]" : "w-64"}`}
    >
      <div className={`flex h-[72px] items-center border-b border-slate-200 dark:border-slate-800 ${collapsed ? "justify-center px-3" : "gap-3 px-5"}`}>
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm shadow-blue-600/20">
          <Plane size={21} />
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <p className="truncate text-[15px] font-bold tracking-wide text-slate-900 dark:text-white">AEROOPS</p>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">Operations</p>
          </div>
        )}
      </div>

      <div className={`px-3 pb-2 pt-6 ${collapsed ? "text-center" : "px-5"}`}>
        {!collapsed && <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">Workspace</p>}
        {collapsed && <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400">Menu</span>}
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3" aria-label="Main navigation">
        {navigation.map(({ label, to, icon: Icon, available }) => {
          if (!available) {
            return (
              <div
                key={label}
                title={collapsed ? `${label} — coming soon` : `${label} — coming soon`}
                className={`flex cursor-not-allowed items-center rounded-xl px-3 py-2.5 text-sm font-medium text-slate-400 dark:text-slate-600 ${collapsed ? "justify-center" : "gap-3"}`}
                aria-disabled="true"
              >
                <Icon size={19} />
                {!collapsed && <><span className="flex-1">{label}</span><span className="text-[9px] font-semibold uppercase tracking-wide">Soon</span></>}
              </div>
            );
          }
          return (
            <NavLink
              key={label}
              to={to}
              title={collapsed ? label : undefined}
              className={({ isActive }) => `flex items-center rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${collapsed ? "justify-center" : "gap-3"} ${isActive ? "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-white"}`}
            >
              <Icon size={19} />
              {!collapsed && <span>{label}</span>}
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-slate-200 p-3 dark:border-slate-800">
        <button
          type="button"
          onClick={onToggle}
          className="flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-white"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight size={17} /> : <><ChevronLeft size={17} /><span>Collapse menu</span></>}
        </button>
        {!collapsed && <div className="mt-3 flex items-center gap-2 px-2 text-[10px] text-slate-400"><Activity size={13} /><span>Airline Operations Platform</span></div>}
      </div>
    </aside>
  );
}
