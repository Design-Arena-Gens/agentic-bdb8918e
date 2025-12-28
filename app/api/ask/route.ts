import { NextResponse } from "next/server";
import { generateAgentResponse } from "@/lib/agent";

export const runtime = "edge";

export async function POST(request: Request) {
  try {
    const { question } = (await request.json()) as { question?: string };
    if (!question || typeof question !== "string") {
      return NextResponse.json(
        {
          error: "Invalid payload. Provide a non-empty question string.",
        },
        { status: 400 }
      );
    }

    const response = generateAgentResponse(question);

    return NextResponse.json({
      question,
      response,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("/api/ask failed", error);
    return NextResponse.json(
      {
        error: "Unexpected server error while generating answer.",
      },
      { status: 500 }
    );
  }
}
