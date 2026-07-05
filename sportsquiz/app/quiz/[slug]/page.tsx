"use client";

import { useEffect, useState } from "react";

import { getQuizBySlug, normalizeAnswer } from "@/lib/quizzes";

export default function QuizPage({ params }: { params: Promise<{ slug: string }> }) {
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [score, setScore] = useState<number | null>(null);
  const [resolvedParams, setResolvedParams] = useState<{ slug: string } | null>(null);

  useEffect(() => {
    void params.then((value) => setResolvedParams(value));
  }, [params]);

  const slug = resolvedParams?.slug;
  const quiz = slug ? getQuizBySlug(slug) : undefined;

  if (!quiz) {
    return <div className="min-h-screen bg-black p-10 text-white">Quiz ikke fundet</div>;
  }

  const checkAnswers = () => {
    let correct = 0;

    Object.entries(quiz.questions).forEach(([question, value]) => {
      const normalizedInput = normalizeAnswer(inputs[question] ?? "");
      const isCorrect = value.acceptedAnswers.some((answer) => normalizeAnswer(answer) === normalizedInput);

      if (isCorrect) {
        correct += 1;
      }
    });

    setScore(correct);
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_#111827,_#000000)] p-6 text-white sm:p-10">
      <div className="mx-auto flex max-w-4xl flex-col gap-6 rounded-3xl border border-white/10 bg-gray-950/80 p-6 shadow-2xl backdrop-blur sm:p-8">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-blue-300">
            {quiz.category} · {quiz.difficulty}
          </p>
          <h1 className="text-3xl font-bold sm:text-4xl">{quiz.title}</h1>
          <p className="mt-3 text-lg text-gray-300">{quiz.description}</p>
        </div>

        <div className="space-y-4">
          {Object.keys(quiz.questions).map((question, index) => (
            <div key={question} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-sm font-semibold text-gray-200">{index + 1}. {question}</p>
                <span className="text-xs uppercase tracking-[0.25em] text-gray-400">Svar</span>
              </div>
              <input
                className="w-full rounded-xl border border-white/10 bg-black/60 p-3 text-white outline-none ring-0 placeholder:text-gray-500"
                placeholder="Skriv dit svar her"
                value={inputs[question] ?? ""}
                onChange={(event) =>
                  setInputs((current) => ({ ...current, [question]: event.target.value }))
                }
              />
            </div>
          ))}
        </div>

        <button
          onClick={checkAnswers}
          className="rounded-full bg-green-600 px-5 py-3 font-semibold transition hover:bg-green-500"
        >
          Check svar
        </button>

        {score !== null && (
          <div className="rounded-2xl border border-green-500/20 bg-green-500/10 p-4">
            <p className="text-xl font-semibold">
              Score: {score} / {Object.keys(quiz.questions).length}
            </p>
            <p className="mt-1 text-sm text-gray-300">
              Du fik {score} rigtige svar af {Object.keys(quiz.questions).length}.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
