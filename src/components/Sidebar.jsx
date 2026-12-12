import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  Calculator,
  ClipboardList,
  Trophy,
  GraduationCap,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Materi Turunan",
    path: "/materi",
    icon: BookOpen,
  },
  {
    name: "Kalkulator",
    path: "/kalkulator",
    icon: Calculator,
  },
  {
    name: "Latihan Quiz",
    path: "/quiz",
    icon: ClipboardList,
  },
  {
    name: "Hasil Belajar",
    path: "/hasil",
    icon: Trophy,
  },
];

function Sidebar() {
  return (
    <aside className="flex min-h-screen w-64 shrink-0 flex-col border-r border-slate-200 bg-white px-5 py-6">
      {/* Logo */}
      <div className="mb-10 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-2xl font-bold text-white">
          ∂
        </div>

        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-slate-800">
            DERIVA
          </h1>
          <p className="text-xs text-slate-400">Interactive Math Learning</p>
        </div>
      </div>

      {/* Navigation */}
      <div className="mb-3 px-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Menu Utama
        </p>
      </div>

      <nav className="flex flex-col gap-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                  isActive
                    ? "bg-blue-50 text-blue-600"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                }`
              }
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom Information */}
      <div className="mt-auto rounded-2xl bg-blue-50 p-4">
        <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
          <GraduationCap size={20} />
        </div>

        <h3 className="text-sm font-semibold text-slate-800">Keep Learning!</h3>

        <p className="mt-1 text-xs leading-relaxed text-slate-500">
          Pahami konsep turunan dan tingkatkan kemampuan matematikamu.
        </p>
      </div>

      <p className="mt-5 text-center text-xs text-slate-400">DERIVA © 2026</p>
    </aside>
  );
}

export default Sidebar;
