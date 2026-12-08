
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { RefreshCw } from "lucide-react";

export default function RetryResearchButton({ projectId }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleRetry() {
    try {
      setLoading(true);

      const response = await fetch(`/api/research/${projectId}/run`, {
        method: "POST",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Research retry failed.");
      }

      router.refresh();
    } catch (error) {
      console.error("Retry research error:", error);
      alert(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleRetry}
      disabled={loading}
      className="inline-flex items-center gap-2 rounded-lg border border-purple-200 px-3 py-2 text-sm font-medium text-purple-700 transition hover:bg-purple-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-purple-900 dark:text-purple-300 dark:hover:bg-purple-950"
    >
      <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
      {loading ? "Retrying..." : "Retry Research"}
    </button>
  );
}
