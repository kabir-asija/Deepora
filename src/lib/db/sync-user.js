
import { currentUser } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";

export async function syncUser() {
  console.log("1. Starting user synchronization");

  const clerkUser = await currentUser();

  console.log("2. Clerk user:", clerkUser?.id);

  if (!clerkUser) {
    throw new Error("No authenticated Clerk user found");
  }

  const email =
    clerkUser.primaryEmailAddress?.emailAddress;

  console.log("3. User email:", email);

  if (!email) {
    throw new Error("Clerk email is missing");
  }

  const name = [
    clerkUser.firstName,
    clerkUser.lastName,
  ].filter(Boolean).join(" ") || "Deepora User";

  const existing = await db
    .select()
    .from(users)
    .where(eq(users.clerkUserId, clerkUser.id))
    .limit(1);

  console.log("4. Existing database user:", existing.length);

  if (existing.length > 0) {
    console.log("5. User already exists");
    return existing[0];
  }

  console.log("6. Attempting database insert");

  const [newUser] = await db
    .insert(users)
    .values({
      clerkUserId: clerkUser.id,
      name,
      email,
    })
    .returning();

  console.log("7. Insert result:", newUser);

  return newUser;
}
