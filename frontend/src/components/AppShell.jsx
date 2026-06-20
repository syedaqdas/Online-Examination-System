import { BarChart3, BookOpenCheck, LogOut, Menu, Trophy, Users, X } from "lucide-react";
import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AppShell() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  const studentLinks = [
    { to: "/student", label: "Available exams", icon: BookOpenCheck },
    { to: "/student/results", label: "My results", icon: Trophy }
  ];

  const adminLinks = [
    { to: "/admin", label: "Admin workspace", icon: BarChart3 },
    { to: "/admin#students", label: "Students", icon: Users }
  ];

  const links = user.role === "admin" ? adminLinks : studentLinks;

  return (
    <div className="min-h-screen bg-ink text-white">
      <header className="sticky top-0 z-40 border-b border-line bg-ink/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line lg:hidden"
              onClick={() => setOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={20} />
            </button>
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-mint font-black text-ink">
              EF
            </div>
            <div>
              <p className="text-sm font-black">ExamFlow</p>
              <p className="text-xs text-slate-400">Online Examination System</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-bold">{user.name}</p>
              <p className="text-xs capitalize text-slate-400">{user.role}</p>
            </div>
            <button className="button-secondary px-3" onClick={logout} title="Sign out">
              <LogOut size={17} />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1500px] lg:grid-cols-[250px_minmax(0,1fr)]">
        <aside
          className={`fixed inset-y-0 left-0 z-50 w-[280px] border-r border-line bg-panel p-4 transition-transform lg:sticky lg:top-16 lg:z-0 lg:h-[calc(100vh-4rem)] lg:w-auto lg:translate-x-0 ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="mb-5 flex items-center justify-between lg:hidden">
            <strong>Navigation</strong>
            <button
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line"
              onClick={() => setOpen(false)}
              aria-label="Close navigation"
            >
              <X size={19} />
            </button>
          </div>
          <nav className="space-y-1">
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/student" || to === "/admin"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-11 items-center gap-3 rounded-md px-3 text-sm font-bold transition ${
                    isActive ? "bg-mint text-ink" : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`
                }
              >
                <Icon size={18} />
                {label}
              </NavLink>
            ))}
          </nav>
        </aside>

        <main className="min-w-0 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
