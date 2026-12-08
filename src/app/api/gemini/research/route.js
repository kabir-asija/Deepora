import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { gemini } from "@/lib/gemini";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function generateResearch(prompt) {
  const delays = [1000, 2000, 4000];

  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      return await gemini.interactions.create({
        model: "gemini-3.1-flash-lite",
        input: `You are Deepora, an AI research assistant.

Research topic:
${prompt}

Instructions:
1. Create a structured research report.
2. Include an executive summary.
3. Explain important concepts and findings.
4. Include advantages, disadvantages, and challenges.
5. Provide a conclusion.
6. Never invent statistics, citations, or sources.
7. Clearly identify information that may be outdated.
8. Do not claim to have performed live web research.

Format the report using Markdown headings.`,
      });
    } catch (error) {
      const message = error.message || "";

      const temporary =
        /503|UNAVAILABLE|high demand|overloaded|500|502|504/i.test(message);

      if (!temporary || attempt === 2) {
        throw error;
      }

      await sleep(delays[attempt]);
    }
  }
}

export async function POST(request) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized. Please sign in." },
        { status: 401 },
      );
    }

    const body = await request.json();
    const prompt = body.prompt?.trim();

    if (!prompt || prompt.length > 4000) {
      return NextResponse.json(
        { error: "Enter a prompt of up to 4,000 characters." },
        { status: 400 },
      );
    }

    const response = await generateResearch(prompt);

    return NextResponse.json({
      success: true,
      answer: response.output_text || "",
      sources: [],
      researchMode: "knowledge_based",
    });
  } catch (error) {
    console.error("Gemini research error:", error);

    const message = error.message || "";

    const overloaded = /503|UNAVAILABLE|high demand|overloaded/i.test(message);

    const quotaExceeded = /429|RESOURCE_EXHAUSTED|quota/i.test(message);

    return NextResponse.json(
      {
        success: false,
        error: overloaded
          ? "Gemini is temporarily overloaded. Please try again shortly."
          : quotaExceeded
            ? "Gemini free-tier quota has been reached. Please try again when your quota resets."
            : "Research generation failed. Check the server logs.",
      },
      {
        status: overloaded ? 503 : quotaExceeded ? 429 : 500,
      },
    );
  }
}
