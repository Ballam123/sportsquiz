import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const body = await request.json();

  const question = await prisma.question.create({
    data: {
      quizId: body.quizId,
      prompt: body.prompt,
      answer: body.answer,
      aliases: body.aliases,
    },
  });

  return NextResponse.json(question);
}
