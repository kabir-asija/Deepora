
import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";

import { db } from "@/lib/db";
import { researchProjects } from "@/lib/db/schema";
import { syncUser } from "@/lib/db/sync-user";
import { getUserUsage } from "@/lib/usage";

export async function POST(request) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized. Please sign in." },
        { status: 401 }
      );
    }

    const body = await request.json();

    const title = body.title?.trim();
    const topic = body.topic?.trim();
    const depth = body.depth || "standard";
    const includeWebSearch = body.includeWebSearch ?? true;

    if (!title || !topic) {
      return NextResponse.json(
        { error: "Research title and topic are required." },
        { status: 400 }
      );
    }

    if (title.length > 255) {
      return NextResponse.json(
        { error: "Title must be 255 characters or fewer." },
        { status: 400 }
      );
    }

    if (!["quick", "standard", "deep"].includes(depth)) {
      return NextResponse.json(
        { error: "Invalid research depth." },
        { status: 400 }
      );
    }

    if (typeof includeWebSearch !== "boolean") {
      return NextResponse.json(
        { error: "Invalid web search setting." },
        { status: 400 }
      );
    }

    const user = await syncUser();

    // Check the user's monthly research allowance.
    const usage = await getUserUsage(user);

    if (!usage.canCreateResearch) {
      return NextResponse.json(
        {
          error: "You have reached your monthly research limit.",
          code: "RESEARCH_LIMIT_REACHED",
          usage,
          message:
            usage.plan === "free"
              ? "Upgrade to Pro for more monthly research projects."
              : "Your monthly research allowance has been used.",
        },
        { status: 403 }
      );
    }

    // Create the research project.
    const [project] = await db
      .insert(researchProjects)
      .values({
        userId: user.id,
        title,
        topic,
        depth,
        includeWebSearch,
        status: "pending",
      })
      .returning();

    return NextResponse.json(
      {
        message: "Research project created successfully.",
        project,
        usage: {
          ...usage,
          used: usage.used + 1,
          remaining: Math.max(0, usage.remaining - 1),
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create research project error:", error);

    return NextResponse.json(
      { error: "Unable to create research project." },
      { status: 500 }
    );
  }
}
