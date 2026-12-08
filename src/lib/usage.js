
import { and, count, eq, gte, lt } from "drizzle-orm";

import { db } from "@/lib/db";
import { researchProjects } from "@/lib/db/schema";

export const PLAN_LIMITS = {
  free: 2,
  pro: 100,
};

export function getPlanLimit(plan) {
  return PLAN_LIMITS[plan] ?? PLAN_LIMITS.free;
}

export function getCurrentMonthRange() {
  const now = new Date();

  const start = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)
  );

  const end = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1)
  );

  return { start, end };
}

export async function getMonthlyUsage(userId) {
  const { start, end } = getCurrentMonthRange();

  const [result] = await db
    .select({ total: count() })
    .from(researchProjects)
    .where(
      and(
        eq(researchProjects.userId, userId),
        gte(researchProjects.createdAt, start),
        lt(researchProjects.createdAt, end)
      )
    );

  return Number(result?.total ?? 0);
}

export async function getUserUsage(user) {
  const plan = user.plan || "free";
  const limit = getPlanLimit(plan);
  const used = await getMonthlyUsage(user.id);

  return {
    plan,
    used,
    limit,
    remaining: Math.max(0, limit - used),
    canCreateResearch: used < limit,
  };
}
