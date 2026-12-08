
"use client";

import { useState } from "react";

export default function ResearchPlan({ plan }) {
  const [isOpen, setIsOpen] = useState(false);

  if (!plan) return null;

  return (
    <section className="mb-8 overflow-hidden rounded-xl border border-purple-200 dark:border-purple-900">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between bg-purple-50 px-5 py-4 text-left transition hover:bg-purple-100 dark:bg-purple-950/40 dark:hover:bg-purple-950/60"
      >
        <div>
          <h2 className="font-semibold text-gray-900 dark:text-white">
            Research Plan
          </h2>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            View how Deepora planned this research
          </p>
        </div>

        <span className="text-xl text-purple-700">
          {isOpen ? "−" : "+"}
        </span>
      </button>

      {isOpen && (
        <div className="whitespace-pre-wrap break-words border-t border-purple-200 bg-white p-5 leading-7 text-gray-700 dark:border-purple-900 dark:bg-gray-900 dark:text-gray-300">
          {plan}
        </div>
      )}
    </section>
  );
}
