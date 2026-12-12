import { useState, useEffect } from "react";
import {
  Trophy,
  Target,
  ClipboardList,
  TrendingUp,
  Trash2,
  CalendarDays,
  Award,
} from "lucide-react";

import { getQuizHistory, clearQuizHistory } from "../utils/quizStorage";

function Results() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    setHistory(getQuizHistory());
  }, []);

  const totalAttempts = history.length;

  const highestScore =
    totalAttempts > 0 ? Math.max(...history.map((item) => item.percentage)) : 0;

  const averageScore =
    totalAttempts > 0
      ? Math.round(
          history.reduce((total, item) => total + item.percentage, 0) /
            totalAttempts,
        )
      : 0;

  const handleClearHistory = () => {
    const confirmed = window.confirm(
      "Apakah kamu yakin ingin menghapus seluruh riwayat quiz?",
    );

    if (confirmed) {
      clearQuizHistory();
      setHistory([]);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="mx-auto max-w-6xl">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm font-medium text-blue-600">
          <TrendingUp size={17} />
          Progress Pembelajaran
        </div>

        <h1 className="mt-2 text-3xl font-bold text-slate-800">
          Hasil Belajar
        </h1>

        <p className="mt-2 text-slate-500">
          Pantau perkembangan dan hasil latihan turunanmu.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          title="Total Percobaan"
          value={totalAttempts}
          description="Quiz telah dikerjakan"
          icon={ClipboardList}
          color="blue"
        />

        <StatCard
          title="Skor Tertinggi"
          value={`${highestScore}%`}
          description="Pencapaian terbaik"
          icon={Trophy}
          color="amber"
        />

        <StatCard
          title="Rata-rata Nilai"
          value={`${averageScore}%`}
          description="Rata-rata seluruh quiz"
          icon={Target}
          color="green"
        />
      </div>

      {/* History */}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-6">
          <div>
            <h2 className="text-lg font-bold text-slate-800">Riwayat Quiz</h2>

            <p className="mt-1 text-sm text-slate-500">
              Daftar hasil latihan yang pernah kamu kerjakan.
            </p>
          </div>

          {history.length > 0 && (
            <button
              onClick={handleClearHistory}
              className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-500 transition hover:bg-red-50"
            >
              <Trash2 size={16} />
              Hapus Riwayat
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
              <Award size={30} className="text-slate-400" />
            </div>

            <h3 className="mt-4 font-bold text-slate-700">Belum Ada Riwayat</h3>

            <p className="mt-2 text-sm text-slate-500">
              Kerjakan quiz terlebih dahulu untuk melihat hasil belajarmu.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {history.map((item, index) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-4 p-6 transition hover:bg-slate-50"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <CalendarDays size={21} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-slate-800">
                      Percobaan #{totalAttempts - index}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {formatDate(item.date)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-xs text-slate-400">Jawaban benar</p>

                    <p className="mt-1 font-semibold text-slate-700">
                      {item.score}/{item.totalQuestions}
                    </p>
                  </div>

                  <div
                    className={`min-w-20 rounded-xl px-4 py-2 text-center font-bold ${
                      item.percentage >= 80
                        ? "bg-green-50 text-green-600"
                        : item.percentage >= 60
                          ? "bg-amber-50 text-amber-600"
                          : "bg-red-50 text-red-500"
                    }`}
                  >
                    {item.percentage}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ title, value, description, icon: Icon, color }) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    amber: "bg-amber-50 text-amber-600",
    green: "bg-green-50 text-green-600",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>

          <h2 className="mt-3 text-3xl font-bold text-slate-800">{value}</h2>

          <p className="mt-2 text-xs text-slate-400">{description}</p>
        </div>

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${colors[color]}`}
        >
          <Icon size={23} />
        </div>
      </div>
    </div>
  );
}

export default Results;
