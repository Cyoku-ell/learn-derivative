import { useState } from "react";
import {
  BookOpen,
  ChevronRight,
  Lightbulb,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
} from "lucide-react";

import materials from "../data/materials";

function Materials() {
  const [selectedMaterial, setSelectedMaterial] = useState(materials[0]);
  const [showSteps, setShowSteps] = useState(false);

  const handleSelectMaterial = (material) => {
    setSelectedMaterial(material);
    setShowSteps(false);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-7">
      {/* Page Heading */}
      <section>
        <div className="flex items-center gap-2 text-sm font-medium text-blue-600">
          <BookOpen size={17} />
          Learning Center
        </div>

        <h1 className="mt-2 text-3xl font-bold text-slate-800">
          Materi Turunan
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Pelajari konsep turunan fungsi mulai dari dasar hingga penerapannya.
        </p>
      </section>

      {/* Progress */}
      <section className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-blue-900">
              Perjalanan Belajarmu
            </p>
            <p className="mt-1 text-xs text-blue-600">
              Jelajahi seluruh materi yang tersedia.
            </p>
          </div>

          <div className="rounded-xl bg-white p-3 text-blue-600">
            <GraduationCap size={25} />
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between text-xs font-medium text-blue-700">
          <span>Materi dipilih</span>
          <span>
            {selectedMaterial.id} / {materials.length}
          </span>
        </div>

        <div className="mt-2 h-2 overflow-hidden rounded-full bg-blue-100">
          <div
            className="h-full rounded-full bg-blue-600 transition-all duration-300"
            style={{
              width: `${(selectedMaterial.id / materials.length) * 100}%`,
            }}
          />
        </div>
      </section>

      {/* Learning Content */}
      <div className="grid items-start gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        {/* Material Navigation */}
        <aside className="rounded-2xl border border-slate-200 bg-white p-4">
          <h2 className="mb-4 px-2 text-sm font-bold text-slate-800">
            Daftar Materi
          </h2>

          <div className="flex flex-col gap-2">
            {materials.map((material) => {
              const isActive = selectedMaterial.id === material.id;

              return (
                <button
                  key={material.id}
                  onClick={() => handleSelectMaterial(material)}
                  className={`flex w-full items-center gap-3 rounded-xl p-3 text-left transition ${
                    isActive
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-500 hover:bg-slate-50"
                  }`}
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${
                      isActive
                        ? "bg-blue-600 text-white"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {String(material.id).padStart(2, "0")}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold">{material.title}</p>
                    <p className="mt-1 truncate text-xs opacity-70">
                      {material.subtitle}
                    </p>
                  </div>

                  <ChevronRight size={16} />
                </button>
              );
            })}
          </div>
        </aside>

        {/* Material Detail */}
        <main className="min-w-0 space-y-5">
          {/* Material Introduction */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                MATERI {String(selectedMaterial.id).padStart(2, "0")}
              </span>

              <BookOpen size={21} className="text-slate-300" />
            </div>

            <h2 className="mt-5 text-2xl font-bold text-slate-800">
              {selectedMaterial.title}
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-500">
              {selectedMaterial.description}
            </p>
          </section>

          {/* Formula */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-purple-50 p-2 text-purple-600">
                <Lightbulb size={19} />
              </div>

              <h3 className="font-bold text-slate-800">Rumus Penting</h3>
            </div>

            <div className="my-5 rounded-xl bg-slate-50 px-4 py-6 text-center">
              <p className="whitespace-pre-line text-xl font-bold leading-loose text-blue-700 md:text-2xl">
                {selectedMaterial.formula}
              </p>
            </div>

            <p className="text-center text-xs text-slate-400">
              {selectedMaterial.note}
            </p>
          </section>

          {/* Example Question */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
                <CheckCircle2 size={19} />
              </div>

              <h3 className="font-bold text-slate-800">Contoh Soal</h3>
            </div>

            <div className="mt-5 rounded-xl bg-slate-50 p-5">
              <p className="text-sm font-medium text-slate-700">
                {selectedMaterial.example.question}
              </p>
            </div>

            <button
              onClick={() => setShowSteps(!showSteps)}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              {showSteps ? <EyeOff size={17} /> : <Eye size={17} />}
              {showSteps ? "Sembunyikan Pembahasan" : "Lihat Pembahasan"}
            </button>

            {showSteps && (
              <div className="mt-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-800">
                    Langkah Penyelesaian
                  </h4>

                  <span className="text-xs text-slate-400">
                    {selectedMaterial.example.steps.length} langkah
                  </span>
                </div>

                {selectedMaterial.example.steps.map((step, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-600">
                      {index + 1}
                    </div>

                    <p className="pt-1 text-sm leading-relaxed text-slate-600">
                      {step}
                    </p>
                  </div>
                ))}

                <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4">
                  <p className="text-xs font-semibold text-emerald-700">
                    JAWABAN AKHIR
                  </p>

                  <p className="mt-2 text-lg font-bold text-emerald-800">
                    {selectedMaterial.example.answer}
                  </p>
                </div>
              </div>
            )}
          </section>

          {/* Next / Previous Material */}
          <div className="flex items-center justify-between gap-3">
            <button
              disabled={selectedMaterial.id === 1}
              onClick={() =>
                handleSelectMaterial(materials[selectedMaterial.id - 2])
              }
              className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              ← Sebelumnya
            </button>

            <button
              disabled={selectedMaterial.id === materials.length}
              onClick={() =>
                handleSelectMaterial(materials[selectedMaterial.id])
              }
              className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Selanjutnya →
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Materials;
