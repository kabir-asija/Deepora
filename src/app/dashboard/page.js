import Link from "next/link";
import {
  Sparkles,
  Search,
  FileText,
  Clock,
  ArrowUpRight,
  Plus,
  BookOpen,
  CheckCircle2,
  Loader2,
  XCircle,
} from "lucide-react";
import { eq, sql, desc } from "drizzle-orm";

import { researchProjects } from "@/lib/db/schema";
import { db } from "@/lib/db";
import { syncUser } from "@/lib/db/sync-user";
import UsageCard from "@/components/dashboard/usage-card";

export const instant = false;

function StatCard({ title, value, icon: Icon, description, color }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-gray-800 dark:bg-gray-900">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
            {title}
          </p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
            {value}
          </p>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            {description}
          </p>
        </div>

        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    completed:
      "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    running: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    failed: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
    pending:
      "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
        styles[status] || styles.pending
      }`}
    >
      {status}
    </span>
  );
}

export default async function DashboardPage() {
  const user = await syncUser();

  const [stats] = await db
    .select({
      total: sql`count(*)::int`,
      completed: sql`count(*) filter (where ${researchProjects.status} = 'completed')::int`,
      running: sql`count(*) filter (where ${researchProjects.status} = 'running')::int`,
      failed: sql`count(*) filter (where ${researchProjects.status} = 'failed')::int`,
    })
    .from(researchProjects)
    .where(eq(researchProjects.userId, user.id));

  const recentProjects = await db
    .select({
      id: researchProjects.id,
      title: researchProjects.title,
      topic: researchProjects.topic,
      status: researchProjects.status,
      depth: researchProjects.depth,
      createdAt: researchProjects.createdAt,
    })
    .from(researchProjects)
    .where(eq(researchProjects.userId, user.id))
    .orderBy(desc(researchProjects.createdAt))
    .limit(5);

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 dark:bg-gray-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Welcome Section */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-700 via-violet-700 to-indigo-800 p-6 text-white shadow-xl sm:p-10">
          <div className="relative z-10 max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur">
              <Sparkles size={14} />
              Your AI Research Workspace
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Welcome back, {user.name?.split(" ")[0] || "Researcher"}!
            </h1>

            <p className="mt-3 text-sm leading-6 text-purple-100 sm:text-base">
              Turn your ideas into structured research reports with Deepora.
              Continue your work or start exploring something new.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/dashboard/new"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-purple-800 transition hover:bg-purple-50"
              >
                <Plus size={18} />
                Start New Research
              </Link>

              <Link
                href="/dashboard/history"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <Clock size={18} />
                Research History
              </Link>
            </div>
          </div>

          <Sparkles
            className="absolute -right-8 -top-8 h-64 w-64 text-white/10"
            strokeWidth={1}
          />
          <Search
            className="absolute bottom-6 right-20 h-24 w-24 text-white/10"
            strokeWidth={1}
          />
        </section>

        <UsageCard />

        {/* Statistics */}
        <section>
          <div className="mb-4">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
              Research Overview
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Your research activity at a glance.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Total Research"
              value={stats.total}
              icon={FileText}
              description="All your projects"
              color="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400"
            />

            <StatCard
              title="Completed"
              value={stats.completed}
              icon={CheckCircle2}
              description="Successfully generated"
              color="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
            />

            <StatCard
              title="In Progress"
              value={stats.running}
              icon={Loader2}
              description="Currently processing"
              color="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
            />

            <StatCard
              title="Failed"
              value={stats.failed}
              icon={XCircle}
              description="Need another attempt"
              color="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
            />
          </div>
        </section>

        {/* Recent Research */}
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="flex flex-col gap-3 border-b border-gray-100 p-5 dark:border-gray-800 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                Recent Research
              </h2>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Pick up where you left off.
              </p>
            </div>

            <Link
              href="/dashboard/history"
              className="inline-flex items-center gap-1 text-sm font-semibold text-purple-700 transition hover:text-purple-900 dark:text-purple-400"
            >
              View all <ArrowUpRight size={16} />
            </Link>
          </div>

          {recentProjects.length > 0 ? (
            <div className="divide-y divide-gray-100 dark:divide-gray-800">
              {recentProjects.map((project) => (
                <div
                  key={project.id}
                  className="flex flex-col gap-4 p-5 transition hover:bg-gray-50 dark:hover:bg-gray-800/50 sm:flex-row sm:items-center sm:justify-between sm:px-6"
                >
                  <div className="flex min-w-0 items-start gap-4">
                    <div className="rounded-xl bg-purple-100 p-3 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400">
                      <BookOpen size={20} />
                    </div>

                    <div className="min-w-0">
                      <h3 className="truncate font-semibold text-gray-900 dark:text-white">
                        {project.title}
                      </h3>

                      <p className="mt-1 line-clamp-2 text-sm text-gray-500 dark:text-gray-400">
                        {project.topic}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-gray-400">
                        <span className="capitalize">
                          {project.depth} research
                        </span>
                        <span>•</span>
                        <span>
                          {new Date(project.createdAt).toLocaleDateString(
                            "en-IN",
                            {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            },
                          )}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 sm:justify-end">
                    <StatusBadge status={project.status} />

                    <Link
                      href={`/dashboard/research/${project.id}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700 transition hover:border-purple-300 hover:text-purple-700 dark:border-gray-700 dark:text-gray-300 dark:hover:text-purple-400"
                    >
                      View <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="px-5 py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400">
                <FileText size={28} />
              </div>

              <h3 className="mt-5 text-lg font-bold text-gray-900 dark:text-white">
                No research projects yet
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-sm text-gray-500 dark:text-gray-400">
                Start your first AI-powered research project and your reports
                will appear here.
              </p>

              <Link
                href="/dashboard/new"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-purple-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-800"
              >
                <Plus size={18} />
                Create Your First Research
              </Link>
            </div>
          )}
        </section>

        {/* Quick Action */}
        <section className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-purple-100 bg-purple-50 p-5 dark:border-purple-900/50 dark:bg-purple-950/20 sm:flex-row sm:items-center sm:p-6">
          <div>
            <h2 className="font-bold text-gray-900 dark:text-white">
              Have a new research idea?
            </h2>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
              Let Deepora help you explore it.
            </p>
          </div>

          <Link
            href="/dashboard/new"
            className="inline-flex items-center gap-2 rounded-xl bg-purple-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-800"
          >
            <Sparkles size={17} />
            Start Research
          </Link>
        </section>
      </div>
    </main>
  );
}
