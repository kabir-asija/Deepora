
import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { and, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { researchProjects, users } from "@/lib/db/schema";

export async function DELETE(request, { params }) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    const [user] = await db
      .select({ id: users.id })
      .from(users)
      .where(eq(users.clerkUserId, userId))
      .limit(1);

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    const deleted = await db
      .delete(researchProjects)
      .where(
        and(
          eq(researchProjects.id, id),
          eq(researchProjects.userId, user.id)
        )
      )
      .returning({ id: researchProjects.id });

    if (deleted.length === 0) {
      return NextResponse.json(
        { error: "Research project not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Research project deleted successfully",
    });
  } catch (error) {
    console.error("Delete research error:", error);

    return NextResponse.json(
      { error: "Failed to delete research project" },
      { status: 500 }
    );
  }
}
