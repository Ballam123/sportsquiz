import Link from "next/link";

import { quizzes } from "@/lib/quizzes";

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_#111827,_#000000)] p-6 text-white sm:p-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <header className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-blue-300">
            Sports Quiz
          </p>
          <h1 className="text-4xl font-bold sm:text-5xl">Lær sport med korte, klare quizzer</h1>
          <p className="mt-3 max-w-2xl text-lg text-gray-300">
            Vælg en quiz, svar på spørgsmålene og få hurtig feedback. Indholdet er bygget til at være let at læse og nemt at bruge.
          </p>
          <div className="mt-6">
            <Link href="/admin" className="inline-flex rounded-full border border-blue-400/40 px-4 py-2 text-sm font-medium text-blue-300 transition hover:bg-blue-400/10">
              Gå til admin panel
            </Link>
          </div>
        </header>

        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Tilgængelige quizzer</h2>
            <span className="text-sm text-gray-400">{quizzes.length} quizzer</span>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {quizzes.map((quiz) => (
              <Link
                key={quiz.slug}
                href={`/quiz/${quiz.slug}`}
                className="rounded-2xl border border-white/10 bg-gray-900/80 p-6 transition hover:-translate-y-1 hover:bg-gray-800"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="rounded-full bg-blue-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-blue-300">
                    {quiz.category}
                  </span>
                  <span className="text-sm text-gray-400">{quiz.difficulty}</span>
                </div>
                <h3 className="text-xl font-semibold">{quiz.title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-400">{quiz.description}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
