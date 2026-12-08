
import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";

import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { syncUser } from "@/lib/db/sync-user";

const validDepths = ["quick", "standard", "deep"];

export async function GET() {
  try {
    const user = await syncUser();

    return NextResponse.json({
      settings: {
        defaultResearchDepth: user.defaultResearchDepth || "standard",
        defaultIncludeWebSearch: user.defaultIncludeWebSearch ?? true,
      },
    });
  } catch (error) {
    console.error("Get user settings error:", error);

    return NextResponse.json(
      { error: "Could not load your settings." },
      { status: 401 }
    );
  }
}

export async function PATCH(request) {
  try {
    const user = await syncUser();
    const body = await request.json();

    const { defaultResearchDepth, defaultIncludeWebSearch } = body;

    if (!validDepths.includes(defaultResearchDepth)) {
      return NextResponse.json(
        { error: "Invalid research depth." },
        { status: 400 }
      );
    }

    if (typeof defaultIncludeWebSearch !== "boolean") {
      return NextResponse.json(
        { error: "Invalid web search preference." },
        { status: 400 }
      );
    }

    const [updatedUser] = await db
      .update(users)
      .set({
        defaultResearchDepth,
        defaultIncludeWebSearch,
      })
      .where(eq(users.id, user.id))
      .returning({
        defaultResearchDepth: users.defaultResearchDepth,
        defaultIncludeWebSearch: users.defaultIncludeWebSearch,
      });

    return NextResponse.json({
      success: true,
      settings: updatedUser,
      message: "Research preferences saved successfully.",
    });
  } catch (error) {
    console.error("Update user settings error:", error);

    return NextResponse.json(
      { error: "Could not save your settings." },
      { status: 500 }
    );
  }
}
