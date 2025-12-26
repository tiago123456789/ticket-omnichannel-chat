import { NextResponse } from "next/server";
import hasAuthenticated from "@/server/middlewares/hasAuthenticated";
import { TicketRepository } from "@/server/repositories/ticket";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ticketRepository = new TicketRepository();

async function embedQuestion(question: string): Promise<number[]> {
  const response = await fetch("https://api.openai.com/v1/embeddings", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      input: question,
      model: "text-embedding-3-small",
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to embed question");
  }

  const data = await response.json();
  return data.data[0].embedding;
}

export async function POST(request: Request) {
  return hasAuthenticated(request)(async () => {
    try {
      const body = await request.json();

      if (!body.question) {
        return NextResponse.json(
          { error: "questions array is required" },
          { status: 400 }
        );
      }

      const embedding = await embedQuestion(body.question);
      const hasFoundAnswer =
        await ticketRepository.checkHasAnswerOnKnowledgeBase(embedding);

      return NextResponse.json(
        { ...body, hasFoundAnswer: hasFoundAnswer },
        { status: 200 }
      );
    } catch (error) {
      console.error("[POST /api/analyse-questions] Error:", error);
      return NextResponse.json(
        { error: "Internal server error" },
        { status: 500 }
      );
    }
  });
}
