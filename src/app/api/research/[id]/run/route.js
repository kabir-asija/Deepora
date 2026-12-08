
import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { and, eq, inArray } from "drizzle-orm";

import { db } from "@/lib/db";
import { researchProjects } from "@/lib/db/schema";
import { syncUser } from "@/lib/db/sync-user";
import { runResearchAgent } from "@/lib/agents/research-agent";

export async function POST(request, { params }) {
  let projectId;
  let user;

  try {
    // 1. Verify authentication.
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized. Please sign in." },
        { status: 401 }
      );
    }

    // 2. Get project ID.
    const routeParams = await params;
    projectId = routeParams.id;

    // 3. Synchronize user.
    user = await syncUser();

    // 4. Find the user's project.
    const [project] = await db
      .select()
      .from(researchProjects)
      .where(
        and(
          eq(researchProjects.id, projectId),
          eq(researchProjects.userId, user.id)
        )
      )
      .limit(1);

    if (!project) {
      return NextResponse.json(
        { error: "Research project not found." },
        { status: 404 }
      );
    }

    // 5. Only pending or failed projects can run.
    if (!["pending", "failed"].includes(project.status)) {
      return NextResponse.json(
        {
          error:
            project.status === "running"
              ? "This research is already running."
              : "This research has already been completed.",
        },
        { status: 409 }
      );
    }

    // 6. Atomically claim the project.
    // Only one simultaneous request can change it to running.
    const [claimedProject] = await db
      .update(researchProjects)
      .set({ status: "running" })
      .where(
        and(
          eq(researchProjects.id, projectId),
          eq(researchProjects.userId, user.id),
          inArray(researchProjects.status, ["pending", "failed"])
        )
      )
      .returning({ id: researchProjects.id });

    if (!claimedProject) {
      return NextResponse.json(
        { error: "This research has already been started." },
        { status: 409 }
      );
    }

    // 7. Execute LangGraph agent.
    const result = await runResearchAgent({
      topic: project.topic,
      depth: project.depth,
    });

    // 8. Save generated research.
    const [updatedProject] = await db
      .update(researchProjects)
      .set({
        researchPlan: result.plan,
        report: result.report,
        status: "completed",
        completedAt: new Date(),
      })
      .where(
        and(
          eq(researchProjects.id, projectId),
          eq(researchProjects.userId, user.id)
        )
      )
      .returning();

    return NextResponse.json(
      {
        success: true,
        message: "Research completed successfully.",
        project: updatedProject,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Research execution error:", error);

    // Mark the project as failed if execution fails.
    if (projectId && user) {
      try {
        await db
          .update(researchProjects)
          .set({ status: "failed" })
          .where(
            and(
              eq(researchProjects.id, projectId),
              eq(researchProjects.userId, user.id),
              eq(researchProjects.status, "running")
            )
          );
      } catch (updateError) {
        console.error("Failed to update research status:", updateError);
      }
    }

    const status =
      error.code === "GEMINI_QUOTA_EXCEEDED" ? 429 : 500;

    return NextResponse.json(
      {
        error: error.message || "Research generation failed.",
        code: error.code || "RESEARCH_ERROR",
      },
      { status }
    );
  }
}
