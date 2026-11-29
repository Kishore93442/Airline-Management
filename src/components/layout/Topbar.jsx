import { Bell, LogOut, Moon, Sun } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";

export default function Topbar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const displayName = user?.first_name || user?.username || "AeroOps User";
  const initials = displayName
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur-xl sm:px-7 dark:border-slate-800 dark:bg-slate-950/90">
      <div className="min-w-0">
        <p className="text-xs font-medium text-slate-400">Workspace / Overview</p>
        <h1 className="mt-0.5 truncate text-base font-bold text-slate-900 dark:text-white">Dashboard</h1>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <button type="button" className="relative rounded-xl border border-slate-200 p-2.5 text-slate-500 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-900" aria-label="Notifications" title="Notifications">
          <Bell size={18} />
          <span className="absolute right-2 top-2 size-1.5 rounded-full bg-blue-600" />
        </button>
        <button type="button" onClick={toggleTheme} className="rounded-xl border border-slate-200 p-2.5 text-slate-500 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-900" aria-label="Toggle theme" title="Toggle theme">
          {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
        </button>
        <div className="hidden h-8 w-px bg-slate-200 sm:block dark:bg-slate-800" />
        <div className="hidden items-center gap-2.5 sm:flex">
          <div className="flex size-9 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700 dark:bg-blue-500/20 dark:text-blue-300">{initials}</div>
          <div className="max-w-32">
            <p className="truncate text-xs font-semibold text-slate-800 dark:text-slate-100">{displayName}</p>
            <p className="truncate text-[10px] text-slate-400">{user?.job_title || user?.department || "AeroOps Team"}</p>
          </div>
        </div>
        <button type="button" onClick={logout} className="flex items-center gap-2 rounded-xl px-2.5 py-2.5 text-sm font-semibold text-slate-500 transition-colors hover:bg-red-50 hover:text-red-600 dark:text-slate-400 dark:hover:bg-red-500/10 dark:hover:text-red-400" title="Logout">
          <LogOut size={17} />
          <span className="hidden lg:inline">Logout</span>
        </button>
      </div>
    </header>
  );
}
