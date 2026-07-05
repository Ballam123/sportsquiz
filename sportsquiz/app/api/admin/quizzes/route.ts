import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

export async function GET() {
  const quizzes = await prisma.quiz.findMany({
    include: { questions: true },
  });

  return NextResponse.json(quizzes);
}

export async function POST(request: Request) {
  const body = await request.json();

  const quiz = await prisma.quiz.create({
    data: {
      slug: body.slug,
      title: body.title,
      description: body.description,
    },
  });

  return NextResponse.json(quiz);
}
