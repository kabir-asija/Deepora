
import ResearchForm from "@/components/research/research-form";

export const metadata = {
  title: "New Research | Deepora",
};

export default function NewResearchPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-8">
        <p className="text-sm font-medium text-purple-600">
          RESEARCH WORKSPACE
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
          Start a new research
        </h1>

        <p className="mt-3 text-gray-500">
          Tell Deepora what you want to investigate. Your AI research
          assistant will help turn your question into a detailed report.
        </p>
      </div>

      <ResearchForm />
    </div>
  );
}
