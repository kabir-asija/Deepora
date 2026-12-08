
import { Clock, FileText } from "lucide-react";

function Skeleton({ className = "" }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-gray-200 dark:bg-gray-800 ${className}`}
    />
  );
}

export default function HistoryLoading() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 dark:bg-gray-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-purple-600">
              <Clock size={20} />
              <Skeleton className="h-7 w-48" />
            </div>
            <Skeleton className="h-4 w-72 max-w-full" />
          </div>

          <Skeleton className="h-11 w-40" />
        </section>

        {/* Search / Filter */}
        <section className="flex flex-col gap-3 sm:flex-row">
          <Skeleton className="h-11 flex-1" />
          <Skeleton className="h-11 w-full sm:w-40" />
        </section>

        {/* Project List */}
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
          <div className="border-b border-gray-100 p-5 dark:border-gray-800">
            <Skeleton className="h-6 w-44" />
            <Skeleton className="mt-2 h-4 w-60" />
          </div>

          <div className="divide-y divide-gray-100 dark:divide-gray-800">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
              >
                <div className="flex min-w-0 items-start gap-4">
                  <Skeleton className="h-12 w-12 shrink-0 rounded-xl" />

                  <div className="min-w-0 flex-1 space-y-3">
                    <Skeleton className="h-5 w-56 max-w-full" />
                    <Skeleton className="h-4 w-80 max-w-full" />

                    <div className="flex flex-wrap gap-2">
                      <Skeleton className="h-5 w-20" />
                      <Skeleton className="h-5 w-24" />
                      <Skeleton className="h-5 w-28" />
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Skeleton className="h-9 w-24" />
                  <Skeleton className="h-9 w-20" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Pagination placeholder */}
        <div className="flex justify-center gap-2">
          <Skeleton className="h-9 w-9" />
          <Skeleton className="h-9 w-9" />
          <Skeleton className="h-9 w-9" />
        </div>
      </div>
    </main>
  );
}
