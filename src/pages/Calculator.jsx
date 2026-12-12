import { useState } from "react";
import {
  Calculator,
  ArrowRight,
  RotateCcw,
  Lightbulb,
  CheckCircle2,
  AlertCircle,
  Sparkles,
} from "lucide-react";

import { BlockMath } from "react-katex";
import "katex/dist/katex.min.css";

import { calculateDerivative } from "../utils/derivative";

// Mengubah format pangkat JavaScript menjadi format LaTeX
function toLatex(expression) {
  return expression.replace(/\^(\d+)/g, "^{$1}");
}

function CalculatorPage() {
  const [expression, setExpression] = useState("3x^2 + 6x + 5");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const examples = [
    "3x^2 + 6x + 5",
    "5x^3 + 2x^2 - 4",
    "7x^4 - 3x + 8",
    "x^2 + 5x",
  ];

  const handleCalculate = () => {
    try {
      const calculation = calculateDerivative(expression);

      setResult(calculation);
      setError("");
    } catch (err) {
      setResult(null);
      setError(err.message);
    }
  };

  const handleReset = () => {
    setExpression("");
    setResult(null);
    setError("");
  };

  const handleExample = (example) => {
    setExpression(example);
    setResult(null);
    setError("");
  };

  return (
    <div className="mx-auto max-w-5xl space-y-7">
      {/* Heading */}
      <section>
        <div className="flex items-center gap-2 text-sm font-medium text-blue-600">
          <Calculator size={18} />
          Interactive Calculator
        </div>

        <h1 className="mt-2 text-3xl font-bold text-slate-800">
          Kalkulator Turunan
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Hitung turunan fungsi polinomial dan pelajari proses pengerjaannya.
        </p>
      </section>

      {/* Input Calculator */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
            <Calculator size={23} />
          </div>

          <div>
            <h2 className="font-bold text-slate-800">Masukkan Fungsi</h2>

            <p className="text-xs text-slate-400">
              Gunakan variabel x dan tanda ^ untuk pangkat.
            </p>
          </div>
        </div>

        <label className="mb-2 mt-7 block text-sm font-semibold text-slate-700">
          Fungsi f(x)
        </label>

        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={expression}
            onChange={(e) => {
              setExpression(e.target.value);
              setResult(null);
              setError("");
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleCalculate();
            }}
            placeholder="Contoh: 3x^2 + 6x + 5"
            className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 font-mono text-base text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
          />

          <button
            onClick={handleCalculate}
            className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Hitung Turunan
            <ArrowRight size={18} />
          </button>
        </div>

        {/* Examples */}
        <div className="mt-5">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
            Coba contoh fungsi
          </p>

          <div className="flex flex-wrap gap-2">
            {examples.map((example) => (
              <button
                key={example}
                onClick={() => handleExample(example)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-xs text-slate-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
              >
                {example}
              </button>
            ))}
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mt-5 flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-4">
            <AlertCircle className="mt-0.5 shrink-0 text-red-500" size={19} />

            <div>
              <p className="text-sm font-semibold text-red-700">
                Tidak dapat menghitung fungsi
              </p>

              <p className="mt-1 text-xs text-red-600">{error}</p>
            </div>
          </div>
        )}
      </section>

      {/* Calculation Result */}
      {result && (
        <section className="space-y-5">
          {/* Final Answer */}
          <div className="overflow-hidden rounded-2xl border border-blue-100 bg-white">
            <div className="flex items-center justify-between border-b border-blue-100 bg-blue-50 px-6 py-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={19} className="text-blue-600" />

                <h2 className="font-bold text-blue-900">Hasil Turunan</h2>
              </div>

              <Sparkles size={19} className="text-blue-400" />
            </div>

            <div className="px-5 py-10 text-center">
              <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Hasil Perhitungan
              </p>

              <div className="overflow-x-auto text-2xl font-bold text-blue-700 md:text-3xl">
                <BlockMath math={`f'(x) = ${toLatex(result.derivative)}`} />
              </div>
            </div>
          </div>

          {/* Steps */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
                <Lightbulb size={22} />
              </div>

              <div>
                <h2 className="font-bold text-slate-800">
                  Langkah Penyelesaian
                </h2>

                <p className="text-xs text-slate-400">
                  Pelajari proses turunan setiap suku.
                </p>
              </div>
            </div>

            {/* Original Function */}
            <div className="mt-6 rounded-xl bg-slate-50 p-4">
              <p className="mb-2 text-xs font-semibold uppercase text-slate-400">
                Fungsi Awal
              </p>

              <div className="overflow-x-auto text-lg text-slate-700">
                <BlockMath math={`f(x) = ${toLatex(result.original)}`} />
              </div>
            </div>

            {/* Individual Steps */}
            <div className="mt-7 space-y-5">
              {result.steps.map((step, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-600">
                    {index + 1}
                  </div>

                  <div className="min-w-0 flex-1 border-b border-slate-100 pb-5">
                    <p className="text-sm font-semibold text-slate-800">
                      Suku: {step.original}
                    </p>

                    <p className="mt-2 text-sm leading-relaxed text-slate-500">
                      {step.explanation}
                    </p>

                    {step.calculation && (
                      <div className="mt-3 rounded-lg bg-slate-50 p-3">
                        <p className="font-mono text-sm text-blue-700">
                          {step.calculation}
                        </p>
                      </div>
                    )}

                    <p className="mt-3 text-sm font-semibold text-emerald-600">
                      Hasil: {step.result}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Final Result */}
            <div className="mt-3 rounded-xl border border-emerald-100 bg-emerald-50 p-5">
              <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">
                Kesimpulan
              </p>

              <div className="mt-3 overflow-x-auto text-lg font-bold text-emerald-800">
                <BlockMath math={`f'(x) = ${toLatex(result.derivative)}`} />
              </div>
            </div>
          </div>

          {/* Reset */}
          <div className="flex justify-end">
            <button
              onClick={handleReset}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              <RotateCcw size={16} />
              Hitung Ulang
            </button>
          </div>
        </section>
      )}

      {/* Formula Reminder */}
      {!result && (
        <section className="rounded-2xl border border-purple-100 bg-purple-50 p-6">
          <div className="flex items-center gap-2">
            <Lightbulb size={19} className="text-purple-600" />

            <h3 className="font-bold text-purple-900">Ingat Rumus Dasar!</h3>
          </div>

          <div className="my-5 text-center text-xl text-purple-800">
            <BlockMath math="f(x)=ax^n \\Rightarrow f'(x)=anx^{n-1}" />
          </div>

          <p className="text-center text-xs leading-relaxed text-purple-700">
            Kalikan koefisien dengan pangkat, kemudian kurangi pangkat dengan
            satu.
          </p>
        </section>
      )}
    </div>
  );
}

export default CalculatorPage;
