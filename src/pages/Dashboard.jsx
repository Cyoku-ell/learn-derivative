import {
  ArrowRight,
  BookOpen,
  Calculator,
  ClipboardList,
  TrendingUp,
} from "lucide-react";
import { Link } from "react-router-dom";

function Dashboard() {
  const stats = [
    {
      title: "Total Materi",
      value: "06",
      description: "Materi pembelajaran",
      icon: BookOpen,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Latihan Soal",
      value: "20",
      description: "Soal untuk dikerjakan",
      icon: ClipboardList,
      color: "bg-purple-50 text-purple-600",
    },
    {
      title: "Progress Belajar",
      value: "0%",
      description: "Perjalanan belajarmu",
      icon: TrendingUp,
      color: "bg-emerald-50 text-emerald-600",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Welcome Section */}
      <section>
        <p className="text-sm font-medium text-blue-600">
          SATU LANGKAH MENUJU PEMAHAMAN
        </p>

        <h1 className="mt-2 text-3xl font-bold text-slate-800">
          Welcome to DERIVA!
        </h1>

        <p className="mt-2 text-slate-500">
          Mari pelajari turunan fungsi dengan cara yang lebih mudah dan
          menyenangkan.
        </p>
      </section>

      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-blue-600 p-8 text-white md:p-10">
        <div className="relative z-10 max-w-xl">
          <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
            INTERACTIVE MATH LEARNING
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight md:text-4xl">
            Master the Art of Derivatives.
          </h2>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-blue-100">
            Pahami konsep turunan, pelajari rumus dasar, dan uji kemampuanmu
            melalui latihan interaktif.
          </p>

          <Link
            to="/materi"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
          >
            Mulai Belajar
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="pointer-events-none absolute -right-10 -top-16 text-[240px] font-bold text-white/10">
          ∂
        </div>
      </section>

      {/* Statistics */}
      <section>
        <div className="mb-5">
          <h2 className="text-lg font-bold text-slate-800">
            Learning Overview
          </h2>
          <p className="text-sm text-slate-400">
            Ringkasan aktivitas pembelajaranmu.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div
                  className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}
                >
                  <Icon size={23} />
                </div>

                <p className="text-sm text-slate-500">{stat.title}</p>

                <h3 className="mt-1 text-3xl font-bold text-slate-800">
                  {stat.value}
                </h3>

                <p className="mt-2 text-xs text-slate-400">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Quick Access */}
      <section>
        <div className="mb-5">
          <h2 className="text-lg font-bold text-slate-800">Quick Access</h2>
          <p className="text-sm text-slate-400">
            Akses fitur pembelajaran dengan cepat.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <Link
            to="/kalkulator"
            className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-blue-300 hover:shadow-md"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Calculator size={23} />
              </div>

              <div>
                <h3 className="font-semibold text-slate-800">
                  Kalkulator Turunan
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  Hitung turunan fungsi dengan mudah.
                </p>
              </div>
            </div>

            <ArrowRight className="text-slate-300 transition group-hover:translate-x-1 group-hover:text-blue-600" />
          </Link>

          <Link
            to="/quiz"
            className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-blue-300 hover:shadow-md"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                <ClipboardList size={23} />
              </div>

              <div>
                <h3 className="font-semibold text-slate-800">Latihan Quiz</h3>
                <p className="mt-1 text-sm text-slate-400">
                  Uji pemahamanmu tentang turunan.
                </p>
              </div>
            </div>

            <ArrowRight className="text-slate-300 transition group-hover:translate-x-1 group-hover:text-blue-600" />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
