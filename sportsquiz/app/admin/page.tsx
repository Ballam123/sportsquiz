"use client";

import { useEffect, useState } from "react";

import type { Quiz, Question } from "@/lib/generated/prisma/client";

type QuizWithQuestions = Quiz & { questions: Question[] };

export default function AdminPage() {
  const [quizzes, setQuizzes] = useState<QuizWithQuestions[]>([]);
  const [slug, setSlug] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [prompt, setPrompt] = useState("");
  const [answer, setAnswer] = useState("");
  const [aliases, setAliases] = useState("");
  const [selectedQuizId, setSelectedQuizId] = useState("");

  async function loadQuizzes() {
    const response = await fetch("/api/admin/quizzes");
    const data = await response.json();
    setQuizzes(data);
    if (data[0]) {
      setSelectedQuizId(data[0].id);
    }
  }

  useEffect(() => {
    void loadQuizzes();
  }, []);

  async function handleCreateQuiz(event: React.FormEvent) {
    event.preventDefault();

    const response = await fetch("/api/admin/quizzes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, title, description }),
    });

    if (response.ok) {
      setSlug("");
      setTitle("");
      setDescription("");
      await loadQuizzes();
    }
  }

  async function handleCreateQuestion(event: React.FormEvent) {
    event.preventDefault();

    const response = await fetch("/api/admin/questions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        quizId: selectedQuizId,
        prompt,
        answer,
        aliases,
      }),
    });

    if (response.ok) {
      setPrompt("");
      setAnswer("");
      setAliases("");
      await loadQuizzes();
    }
  }

  return (
    <main className="min-h-screen bg-black p-10 text-white">
      <h1 className="mb-6 text-3xl font-bold">Admin panel</h1>
      <p className="mb-8 text-gray-400">Opret quizzer og spørgsmål uden at redigere kode.</p>

      <form onSubmit={handleCreateQuiz} className="mb-8 space-y-3 rounded-xl bg-gray-900 p-6">
        <h2 className="text-xl font-semibold">Nyt quiz</h2>
        <input
          className="w-full rounded p-2 text-black"
          placeholder="slug"
          value={slug}
          onChange={(event) => setSlug(event.target.value)}
        />
        <input
          className="w-full rounded p-2 text-black"
          placeholder="titel"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        <input
          className="w-full rounded p-2 text-black"
          placeholder="beskrivelse"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
        <button className="rounded bg-green-600 px-4 py-2" type="submit">
          Opret quiz
        </button>
      </form>

      <form onSubmit={handleCreateQuestion} className="space-y-3 rounded-xl bg-gray-900 p-6">
        <h2 className="text-xl font-semibold">Nyt spørgsmål</h2>
        <select
          className="w-full rounded p-2 text-black"
          value={selectedQuizId}
          onChange={(event) => setSelectedQuizId(event.target.value)}
        >
          {quizzes.map((quiz) => (
            <option key={quiz.id} value={quiz.id}>
              {quiz.title}
            </option>
          ))}
        </select>
        <input
          className="w-full rounded p-2 text-black"
          placeholder="spørgsmål"
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
        />
        <input
          className="w-full rounded p-2 text-black"
          placeholder="korrekt svar"
          value={answer}
          onChange={(event) => setAnswer(event.target.value)}
        />
        <input
          className="w-full rounded p-2 text-black"
          placeholder="aliaser, adskilt med komma"
          value={aliases}
          onChange={(event) => setAliases(event.target.value)}
        />
        <button className="rounded bg-blue-600 px-4 py-2" type="submit">
          Opret spørgsmål
        </button>
      </form>
    </main>
  );
}
