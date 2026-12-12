import { Bell, Search, User } from "lucide-react";

function Navbar() {
  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8">
      {/* Page Information */}
      <div>
        <h2 className="text-lg font-bold text-slate-800">Welcome to DERIVA</h2>
        <p className="text-sm text-slate-400">
          Your personal mathematics learning space.
        </p>
      </div>

      {/* Right Navigation */}
      <div className="flex items-center gap-5">
        <button className="text-slate-400 transition hover:text-blue-600">
          <Search size={20} />
        </button>

        <button className="relative text-slate-400 transition hover:text-blue-600">
          <Bell size={20} />
          <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-red-500" />
        </button>

        <div className="h-8 w-px bg-slate-200" />

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-600">
            <User size={20} />
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-700">Student</p>
            <p className="text-xs text-slate-400">Mathematics Learner</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
