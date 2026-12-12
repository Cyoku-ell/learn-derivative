import { useState } from "react";
import {
  Trophy,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  ClipboardList,
  Lightbulb,
} from "lucide-react";

import questions from "../data/questions";
import { saveQuizResult } from "../utils/quizStorage";

function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [resultSaved, setResultSaved] = useState(false);

  const question = questions[currentQuestion];
  const hasAnswered = selectedAnswer !== null;

  const handleAnswer = (index) => {
    if (hasAnswered) return;

    setSelectedAnswer(index);

    if (index === question.answer) {
      setScore((previousScore) => previousScore + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion((previous) => previous + 1);
      setSelectedAnswer(null);
    } else {
      setIsFinished(true);

      if (!resultSaved) {
        saveQuizResult(score, questions.length);
        setResultSaved(true);
      }
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setIsFinished(false);
    setResultSaved(false);
  };

  const getOptionStyle = (index) => {
    if (!hasAnswered) {
      return "border-slate-200 hover:border-blue-400 hover:bg-blue-50";
    }

    if (index === question.answer) {
      return "border-green-500 bg-green-50 text-green-700";
    }

    if (index === selectedAnswer) {
      return "border-red-400 bg-red-50 text-red-700";
    }

    return "border-slate-200 opacity-50";
  };

  if (isFinished) {
    const percentage = Math.round((score / questions.length) * 100);

    return (
      <div className="mx-auto max-w-3xl">
        <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-50">
            <Trophy size={38} className="text-blue-600" />
          </div>

          <h1 className="mt-6 text-3xl font-bold text-slate-800">
            Quiz Selesai!
          </h1>

          <p className="mt-2 text-slate-500">
            Kamu telah menyelesaikan seluruh soal latihan turunan.
          </p>

          <div className="my-8 rounded-2xl bg-slate-50 p-8">
            <p className="text-sm font-medium text-slate-500">
              Skor Akhir Kamu
            </p>

            <h2 className="mt-2 text-6xl font-bold text-blue-600">
              {percentage}
            </h2>

            <p className="mt-2 text-slate-500">
              {score} dari {questions.length} jawaban benar
            </p>
          </div>

          <h3 className="text-xl font-bold text-slate-800">
            {percentage >= 80
              ? "Luar biasa! 🎉"
              : percentage >= 60
                ? "Bagus! Terus berlatih!"
                : "Jangan menyerah!"}
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            {percentage >= 80
              ? "Kamu sudah memahami materi turunan dengan baik."
              : "Pelajari kembali materi dan coba kerjakan quiz sekali lagi."}
          </p>

          <button
            onClick={handleRestart}
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            <RotateCcw size={18} />
            Ulangi Quiz
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm font-medium text-blue-600">
          <ClipboardList size={17} />
          Latihan Mandiri
        </div>

        <h1 className="mt-2 text-3xl font-bold text-slate-800">Quiz Turunan</h1>

        <p className="mt-2 text-slate-500">
          Uji pemahamanmu tentang materi turunan fungsi.
        </p>
      </div>

      {/* Progress */}
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-semibold text-slate-700">
            Pertanyaan {currentQuestion + 1} dari {questions.length}
          </span>

          <span className="text-sm font-semibold text-blue-600">
            Skor: {score}
          </span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-blue-600 transition-all duration-300"
            style={{
              width: `${((currentQuestion + 1) / questions.length) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <span className="text-sm font-semibold text-blue-600">
          SOAL NOMOR {currentQuestion + 1}
        </span>

        <h2 className="mt-4 text-xl font-bold leading-relaxed text-slate-800">
          {question.question}
        </h2>

        {/* Options */}
        <div className="mt-8 space-y-3">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(index)}
              disabled={hasAnswered}
              className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${getOptionStyle(index)}`}
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 font-bold text-slate-600">
                {String.fromCharCode(65 + index)}
              </span>

              <span className="flex-1 font-medium">{option}</span>

              {hasAnswered && index === question.answer && (
                <CheckCircle2 className="text-green-600" size={21} />
              )}

              {hasAnswered &&
                index === selectedAnswer &&
                index !== question.answer && (
                  <XCircle className="text-red-500" size={21} />
                )}
            </button>
          ))}
        </div>

        {/* Feedback */}
        {hasAnswered && (
          <div
            className={`mt-6 rounded-xl border p-5 ${
              selectedAnswer === question.answer
                ? "border-green-200 bg-green-50"
                : "border-red-200 bg-red-50"
            }`}
          >
            <div className="flex items-center gap-2 font-bold">
              {selectedAnswer === question.answer ? (
                <>
                  <CheckCircle2 size={20} className="text-green-600" />
                  <span className="text-green-700">Jawaban Benar!</span>
                </>
              ) : (
                <>
                  <XCircle size={20} className="text-red-500" />
                  <span className="text-red-700">Jawaban Kurang Tepat</span>
                </>
              )}
            </div>

            <div className="mt-3 flex gap-2">
              <Lightbulb size={18} className="mt-0.5 shrink-0 text-amber-500" />
              <p className="text-sm leading-relaxed text-slate-600">
                {question.explanation}
              </p>
            </div>
          </div>
        )}

        {/* Next Button */}
        <div className="mt-8 flex justify-end">
          <button
            onClick={handleNext}
            disabled={!hasAnswered}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            {currentQuestion === questions.length - 1
              ? "Lihat Hasil"
              : "Soal Berikutnya"}

            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Quiz;
