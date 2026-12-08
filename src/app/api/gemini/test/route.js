import { NextResponse } from "next/server";
import { generateGeminiResponse } from "@/lib/gemini-utils";

export async function POST(request) {
  try {
    const { prompt } = await request.json();

    if (!prompt?.trim()) {
      return NextResponse.json(
        { error: "Prompt is required." },
        { status: 400 }
      );
    }

    const answer = await generateGeminiResponse({ prompt });

    return NextResponse.json({
      success: true,
      answer,
    });
  } catch (error) {
    console.error("Gemini test error:", error);

    return NextResponse.json(
      {
        success: false,
        error: error.message,
        code: error.code || "GEMINI_ERROR",
      },
      {
        status:
          error.code === "GEMINI_QUOTA_EXCEEDED" ? 429 : 500,
      }
    );
  }
}