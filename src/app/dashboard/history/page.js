import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { eq, desc } from "drizzle-orm";
import { redirect } from "next/navigation";

import { db } from "@/lib/db";
import { users, researchProjects } from "@/lib/db/schema";
import DeleteResearchButton from "@/components/research/delete-research-button";
import RetryResearchButton from "@/components/research/retry-research-button";

export const instant = false;

export default async function ResearchHistoryPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/");
  }

  const [user] = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.clerkUserId, userId))
    .limit(1);

  if (!user) {
    return <p className="p-8">User not found.</p>;
  }

  const projects = await db
    .select()
    .from(researchProjects)
    .where(eq(researchProjects.userId, user.id))
    .orderBy(desc(researchProjects.createdAt));

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 dark:bg-gray-950">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/dashboard"
          className="mb-6 inline-block text-sm font-medium text-purple-700 hover:underline"
        >
          ← Back to Dashboard
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Research History
          </h1>

          <p className="mt-2 text-gray-600 dark:text-gray-400">
            View and manage all your previous research projects.
          </p>
        </div>

        {projects.length === 0 ? (
          <div className="rounded-xl border border-gray-200 bg-white p-10 text-center dark:border-gray-800 dark:bg-gray-900">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              No research projects yet
            </h2>

            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Start your first AI research project.
            </p>

            <Link
              href="/dashboard/new"
              className="mt-6 inline-block rounded-lg bg-purple-700 px-5 py-3 font-semibold text-white hover:bg-purple-800"
            >
              Create Research
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {projects.map((project) => (
              <div
                key={project.id}
                className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="min-w-0">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {project.title}
                    </h2>

                    <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                      {project.topic}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-3 text-xs text-gray-500 dark:text-gray-400">
                      <span>
                        Depth: {project.depth}
                      </span>

                      <span>
                        Created:{" "}
                        {new Date(project.createdAt).toLocaleDateString("en-IN")}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-3">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      project.status === "completed"
                        ? "bg-green-100 text-green-700"
                        : project.status === "failed"
                          ? "bg-red-100 text-red-700"
                          : project.status === "running"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-yellow-100 text-yellow-700"
                    }`}>
                      {project.status}
                    </span>

                    <Link
                      href={`/dashboard/research/${project.id}`}
                      className="rounded-lg bg-purple-700 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-800"
                    >
                      View Report
                    </Link>
                      {project.status === "failed" && (
    <RetryResearchButton projectId={project.id} />
  )}
                    <DeleteResearchButton projectId={project.id} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
