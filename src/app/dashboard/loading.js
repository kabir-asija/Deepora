
import {
  Sparkles,
  FileText,
} from "lucide-react";

function Skeleton({ className = "" }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-gray-200 dark:bg-gray-800 ${className}`}
    />
  );
}

export default function DashboardLoading() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 dark:bg-gray-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Welcome Banner */}
        <section className="relative overflow-hidden rounded-3xl bg-purple-800 p-6 sm:p-10">
          <div className="max-w-2xl space-y-4">
            <div className="flex items-center gap-2 text-purple-200">
              <Sparkles size={16} />
              <Skeleton className="h-4 w-40 bg-purple-600" />
            </div>

            <Skeleton className="h-10 w-72 bg-purple-600" />
            <Skeleton className="h-5 w-full max-w-lg bg-purple-600" />
            <Skeleton className="h-5 w-3/4 bg-purple-600" />

            <div className="flex flex-wrap gap-3 pt-3">
              <Skeleton className="h-12 w-44 bg-purple-600" />
              <Skeleton className="h-12 w-40 bg-purple-600" />
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="space-y-4">
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-64" />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900"
              >
                <div className="flex items-center justify-between">
                  <div className="space-y-3">
                    <Skeleton className="h-4 w-28" />
                    <Skeleton className="h-9 w-16" />
                    <Skeleton className="h-3 w-32" />
                  </div>
                  <Skeleton className="h-12 w-12 rounded-xl" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Research */}
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
          <div className="border-b border-gray-100 p-5 dark:border-gray-800 sm:p-6">
            <Skeleton className="h-6 w-40" />
            <Skeleton className="mt-3 h-4 w-56" />
          </div>

          <div className="divide-y divide-gray-100 dark:divide-gray-800">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6"
              >
                <div className="flex items-start gap-4">
                  <Skeleton className="h-12 w-12 shrink-0 rounded-xl" />
                  <div className="space-y-3">
                    <Skeleton className="h-5 w-48" />
                    <Skeleton className="h-4 w-64 max-w-full" />
                    <Skeleton className="h-3 w-36" />
                  </div>
                </div>
                <div className="flex gap-3">
                  <Skeleton className="h-8 w-20 rounded-full" />
                  <Skeleton className="h-9 w-20" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Action */}
        <section className="flex items-center gap-4 rounded-2xl border border-gray-200 p-6 dark:border-gray-800">
          <FileText className="text-gray-300" size={28} />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-5 w-48" />
            <Skeleton className="h-4 w-64 max-w-full" />
          </div>
          <Skeleton className="h-11 w-36" />
        </section>
      </div>
    </main>
  );
}
