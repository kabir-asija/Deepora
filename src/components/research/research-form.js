"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";

export default function ResearchForm() {
  const [title, setTitle] = useState("");
  const [topic, setTopic] = useState("");
  const [depth, setDepth] = useState("standard");
  const [includeWebSearch, setIncludeWebSearch] = useState(true);

  const [settingsLoading, setSettingsLoading] = useState(true);
  const [settingsError, setSettingsError] = useState("");

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  // Load the user's saved research preferences.
  useEffect(() => {
    async function loadPreferences() {
      try {
        const response = await fetch("/api/user/settings");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Could not load your preferences.");
        }

        setDepth(data.settings.defaultResearchDepth || "standard");
        setIncludeWebSearch(data.settings.defaultIncludeWebSearch ?? true);
      } catch (error) {
        console.error("Loading research preferences failed:", error);
        setSettingsError(
          "Could not load saved preferences. Using default settings.",
        );
      } finally {
        setSettingsLoading(false);
      }
    }

    loadPreferences();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();

    setLoading(true);
    setStatus("");

    try {
      // Step 1: Create the research project.
      const createResponse = await fetch("/api/research", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          topic,
          depth,
          includeWebSearch,
        }),
      });

      const createData = await createResponse.json();

      if (!createResponse.ok) {
        if (createData.code === "RESEARCH_LIMIT_REACHED") {
          setStatus(
            "You've reached your monthly limit of 2 research projects. Explore our plans for more.",
          );
          return;
        }

        throw new Error(createData.error || "Could not create project.");
      }

      const projectId = createData.project.id;

      setStatus("Project created. Starting AI research...");

      // Step 2: Run the LangGraph research agent.
      const runResponse = await fetch(`/api/research/${projectId}/run`, {
        method: "POST",
      });

      const runData = await runResponse.json();

      if (!runResponse.ok) {
        throw new Error(runData.error || "Research generation failed.");
      }

      // Step 3: Navigate to the generated report.
      window.location.href = `/dashboard/research/${projectId}`;
    } catch (error) {
      console.error("Research submission error:", error);
      setStatus(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-7 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div>
        <label className="mb-2 block text-sm font-semibold text-gray-800">
          Research title
        </label>

        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="e.g. The future of artificial intelligence"
          required
          maxLength={255}
          className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold text-gray-800">
          What do you want to research?
        </label>

        <textarea
          value={topic}
          onChange={(event) => setTopic(event.target.value)}
          placeholder="Describe your research question in detail. What would you like Deepora to investigate?"
          required
          rows={6}
          className="w-full resize-y rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
        />

        <p className="mt-2 text-xs text-gray-400">
          Be specific. A detailed question generally produces more useful
          research.
        </p>
      </div>

      <div>
        <div className="mb-3 flex items-center justify-between gap-3">
          <label className="block text-sm font-semibold text-gray-800">
            Research depth
          </label>

          {settingsLoading && (
            <span className="text-xs text-gray-400">
              Loading preferences...
            </span>
          )}
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {[
            {
              value: "quick",
              label: "Quick",
              description: "A concise overview",
            },
            {
              value: "standard",
              label: "Standard",
              description: "Balanced investigation",
            },
            {
              value: "deep",
              label: "Deep",
              description: "Detailed investigation",
            },
          ].map((option) => (
            <button
              key={option.value}
              type="button"
              disabled={settingsLoading || loading}
              onClick={() => setDepth(option.value)}
              className={`rounded-xl border p-4 text-left transition disabled:cursor-not-allowed disabled:opacity-60 ${
                depth === option.value
                  ? "border-purple-600 bg-purple-50 ring-2 ring-purple-100"
                  : "border-gray-200 hover:border-gray-400"
              }`}
            >
              <span className="block text-sm font-semibold text-gray-900">
                {option.label}
              </span>

              <span className="mt-1 block text-xs text-gray-500">
                {option.description}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-xl bg-gray-50 p-4">
        <input
          id="web-search"
          type="checkbox"
          checked={includeWebSearch}
          disabled={settingsLoading || loading}
          onChange={(event) => setIncludeWebSearch(event.target.checked)}
          className="mt-1 h-4 w-4 accent-purple-600"
        />

        <div>
          <label
            htmlFor="web-search"
            className="flex items-center gap-2 text-sm font-semibold text-gray-800"
          >
            <Search size={16} />
            Enable web search preference
          </label>

          <p className="mt-1 text-xs text-gray-500">
            Save whether you want web search enabled when this feature is
            supported. Live web search is not currently connected.
          </p>
        </div>
      </div>

      {settingsError && (
        <p className="rounded-lg bg-yellow-50 p-3 text-sm text-yellow-700">
          {settingsError}
        </p>
      )}

      <button
        type="submit"
        disabled={loading || settingsLoading}
        className="w-full rounded-lg bg-purple-700 px-5 py-3 font-semibold text-white transition hover:bg-purple-800 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {settingsLoading
          ? "Loading Preferences..."
          : loading
            ? "Generating Research..."
            : "Create Research"}
      </button>

      {status && (
        <p
          role="status"
          className="rounded-lg bg-green-50 p-3 text-sm text-green-700"
        >
          {status}
        </p>
      )}
    </form>
  );
}
