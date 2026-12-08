
import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";

import { syncUser } from "@/lib/db/sync-user";
import { getUserUsage } from "@/lib/usage";

export async function POST() {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized. Please sign in." },
        { status: 401 }
      );
    }

    const user = await syncUser();
    const usage = await getUserUsage(user);

    return NextResponse.json({
      usage,
      success: true,
    });
  } catch (error) {
    console.error("Get usage error:", error);

    return NextResponse.json(
      { error: "Could not retrieve your usage information." },
      { status: 500 }
    );
  }
}
