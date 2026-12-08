
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Crown,
  Zap,
  Sparkles,
  ArrowUpRight,
  RefreshCw,
} from "lucide-react";

export default function UsageCard() {
  const [usage, setUsage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadUsage() {
    try {
      setError("");

      const response = await fetch("/api/user/usage", {
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Could not load usage.");
      }

      setUsage(data.usage);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUsage();
  }, []);

  if (loading) {
    return (
      <div className="animate-pulse rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="h-5 w-40 rounded bg-gray-200" />
        <div className="mt-5 h-10 w-28 rounded bg-gray-200" />
        <div className="mt-5 h-3 rounded-full bg-gray-200" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-white p-6 shadow-sm">
        <p className="text-sm text-red-600">{error}</p>

        <button
          onClick={loadUsage}
          className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-purple-700"
        >
          <RefreshCw size={15} />
          Try again
        </button>
      </div>
    );
  }

  if (!usage) return null;

  const percentage = Math.min(
    100,
    (usage.used / usage.limit) * 100
  );

  const isPro = usage.plan === "pro";

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div
            className={`rounded-xl p-3 ${
              isPro
                ? "bg-amber-100 text-amber-700"
                : "bg-purple-100 text-purple-700"
            }`}
          >
            {isPro ? <Crown size={22} /> : <Zap size={22} />}
          </div>

          <div>
            <h2 className="font-bold text-gray-900">
              Your Usage
            </h2>
            <p className="text-sm text-gray-500">
              Monthly research allowance
            </p>
          </div>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-bold uppercase ${
            isPro
              ? "bg-amber-100 text-amber-800"
              : "bg-purple-100 text-purple-800"
          }`}
        >
          {usage.plan} Plan
        </span>
      </div>

      <div className="mt-7">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-3xl font-bold text-gray-900">
              {usage.used}
              <span className="text-lg font-medium text-gray-400">
                {" "}/ {usage.limit}
              </span>
            </p>

            <p className="mt-1 text-sm text-gray-500">
              Research projects used this month
            </p>
          </div>

          <p className="text-sm font-semibold text-purple-700">
            {usage.remaining} remaining
          </p>
        </div>

        <div className="mt-4 h-3 overflow-hidden rounded-full bg-gray-100">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              percentage >= 100 ? "bg-red-500" : "bg-purple-600"
            }`}
            style={{ width: `${percentage}%` }}
          />
        </div>

        <p className="mt-2 text-xs text-gray-400">
          {Math.round(percentage)}% of your monthly allowance used
        </p>
      </div>

      {!isPro && (
        <div className="mt-6 rounded-xl border border-purple-100 bg-purple-50 p-4">
          <div className="flex items-start gap-3">
            <Sparkles className="mt-0.5 shrink-0 text-purple-700" size={20} />

            <div className="flex-1">
              <h3 className="text-sm font-bold text-gray-900">
                Need more research?
              </h3>

              <p className="mt-1 text-xs leading-5 text-gray-600">
                Pro offers up to 100 research projects per month.
              </p>

              <Link
                href="/dashboard/plans"
                className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-purple-700 hover:text-purple-900"
              >
                Explore Pro
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      )}

      {isPro && (
        <div className="mt-6 rounded-xl bg-amber-50 p-4">
          <p className="text-sm font-semibold text-amber-900">
            <Crown className="mr-2 inline" size={16} />
            You're enjoying Deepora Pro!
          </p>
          <p className="mt-1 text-xs text-amber-800">
            You have access to up to 100 projects this month.
          </p>
        </div>
      )}
    </section>
  );
}
