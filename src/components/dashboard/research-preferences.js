
"use client";

import { useEffect, useState } from "react";
import { Save, Loader2, Sparkles, Search } from "lucide-react";

const depths = [
  {
    value: "quick",
    label: "Quick",
    description: "Short summaries and essential insights.",
  },
  {
    value: "standard",
    label: "Standard",
    description: "Balanced research with detailed explanations.",
  },
  {
    value: "deep",
    label: "Deep",
    description: "More comprehensive and detailed research.",
  },
];

export default function ResearchPreferences() {
  const [depth, setDepth] = useState("standard");
  const [webSearch, setWebSearch] = useState(true);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadSettings() {
      try {
        const response = await fetch("/api/user/settings");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Could not load settings.");
        }

        setDepth(data.settings.defaultResearchDepth);
        setWebSearch(data.settings.defaultIncludeWebSearch);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadSettings();
  }, []);

  async function handleSave() {
    try {
      setSaving(true);
      setMessage("");
      setError("");

      const response = await fetch("/api/user/settings", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          defaultResearchDepth: depth,
          defaultIncludeWebSearch: webSearch,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Could not save settings.");
      }

      setMessage("Your research preferences have been saved!");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="animate-pulse rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <div className="h-5 w-48 rounded bg-gray-200 dark:bg-gray-800" />
        <div className="mt-5 h-24 rounded-xl bg-gray-100 dark:bg-gray-800" />
      </div>
    );
  }

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-purple-100 p-3 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400">
          <Sparkles size={22} />
        </div>

        <div>
          <h2 className="font-bold text-gray-900 dark:text-white">
            Research Preferences
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Choose your default research settings.
          </p>
        </div>
      </div>

      <div className="mt-7">
        <h3 className="mb-3 text-sm font-semibold text-gray-900 dark:text-white">
          Default Research Depth
        </h3>

        <div className="grid gap-3 sm:grid-cols-3">
          {depths.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setDepth(item.value)}
              className={`rounded-xl border p-4 text-left transition ${
                depth === item.value
                  ? "border-purple-600 bg-purple-50 ring-1 ring-purple-600 dark:bg-purple-950/30"
                  : "border-gray-200 hover:border-purple-300 dark:border-gray-700"
              }`}
            >
              <span className="font-semibold text-gray-900 dark:text-white">
                {item.label}
              </span>

              <p className="mt-2 text-xs leading-5 text-gray-500 dark:text-gray-400">
                {item.description}
              </p>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-7 flex items-center justify-between gap-4 rounded-xl border border-gray-200 p-4 dark:border-gray-700">
        <div className="flex items-start gap-3">
          <Search className="mt-1 text-purple-600" size={20} />
          <div>
            <p className="text-sm font-semibold text-gray-900 dark:text-white">
              Include Web Search
            </p>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              Set your preferred web search option for new research.
            </p>
          </div>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={webSearch}
          aria-label="Include web search by default"
          onClick={() => setWebSearch((value) => !value)}
          className={`relative h-6 w-11 shrink-0 rounded-full transition ${
            webSearch ? "bg-purple-700" : "bg-gray-300 dark:bg-gray-600"
          }`}
        >
          <span
            className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
              webSearch ? "left-6" : "left-1"
            }`}
          />
        </button>
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm text-red-600">
          {error}
        </p>
      )}

      {message && (
        <p role="status" className="mt-4 text-sm text-green-600">
          {message}
        </p>
      )}

      <div className="mt-6 flex justify-end">
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-purple-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? (
            <Loader2 size={17} className="animate-spin" />
          ) : (
            <Save size={17} />
          )}
          {saving ? "Saving..." : "Save Preferences"}
        </button>
      </div>
    </section>
  );
}
