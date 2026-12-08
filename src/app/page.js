import Link from "next/link";
import AuthControls from "@/components/auth-controls";
import {
  Sparkles,
  Search,
  FileText,
  BrainCircuit,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const features = [
  {
    icon: Search,
    title: "Explore any topic",
    description:
      "Turn your research question into a structured exploration of the topic.",
  },
  {
    icon: BrainCircuit,
    title: "AI-powered analysis",
    description:
      "Generate research plans and discover insights with AI assistance.",
  },
  {
    icon: FileText,
    title: "Detailed reports",
    description:
      "Organize your findings into readable reports you can copy and export.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-gray-900">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-8">
          <Link
            href="/"
            className="shrink-0 text-xl font-extrabold tracking-tight sm:text-2xl"
          >
            Deepora<span className="text-violet-600">.</span>
          </Link>

          <AuthControls />
        </div>
      </nav>

      {/* Hero */}
      <section className="relative isolate">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-violet-200/40 blur-[110px]" />
          <div className="absolute right-0 top-40 h-72 w-72 rounded-full bg-blue-100/60 blur-[100px]" />
        </div>

        <div className="mx-auto flex min-h-[650px] max-w-7xl flex-col items-center justify-center px-5 py-24 text-center sm:px-8 sm:py-28">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-2 text-xs font-semibold text-violet-700 sm:text-sm">
            <Sparkles size={15} />
            Your AI-powered research workspace
          </div>

          <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
            Research smarter.
            <span className="mt-2 block bg-gradient-to-r from-violet-700 via-purple-600 to-blue-600 bg-clip-text text-transparent">
              Discover deeper with AI.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-gray-600 sm:text-lg">
            Turn your questions into structured research, thoughtful analysis,
            and comprehensive reports. Explore ideas and make sense of
            information with Deepora.
          </p>

          <div className="mt-9 flex w-full max-w-sm flex-col items-center gap-3 sm:max-w-none sm:flex-row sm:justify-center">
            <AuthControls />
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs font-medium text-gray-500 sm:text-sm">
            <span className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-green-600" />
              Start for free
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-green-600" />
              AI-generated reports
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-green-600" />
              Export to PDF
            </span>
          </div>

          {/* Product preview */}
          <div className="mt-16 w-full max-w-4xl rounded-2xl border border-gray-200 bg-white p-3 text-left shadow-2xl shadow-violet-200/40 sm:mt-20 sm:rounded-3xl sm:p-5">
            <div className="flex items-center gap-2 border-b border-gray-100 pb-4">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
              <span className="ml-3 text-xs font-medium text-gray-400">
                Deepora Research Workspace
              </span>
            </div>

            <div className="grid gap-4 py-5 sm:grid-cols-[1fr_220px] sm:gap-6 sm:py-7">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-lg bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700">
                  <Sparkles size={13} />
                  AI Research Report
                </div>
                <div className="h-5 w-3/4 rounded-md bg-gray-200" />
                <div className="mt-4 h-2.5 w-full rounded bg-gray-100" />
                <div className="mt-2 h-2.5 w-11/12 rounded bg-gray-100" />
                <div className="mt-2 h-2.5 w-4/5 rounded bg-gray-100" />

                <div className="mt-7 space-y-3">
                  <div className="h-3 w-1/3 rounded bg-gray-200" />
                  <div className="h-2.5 w-full rounded bg-gray-100" />
                  <div className="h-2.5 w-10/12 rounded bg-gray-100" />
                  <div className="h-2.5 w-11/12 rounded bg-gray-100" />
                </div>
              </div>

              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-xs font-bold text-gray-700">
                  Research overview
                </p>
                <div className="mt-4 space-y-4">
                  {[
                    "Research plan",
                    "Key findings",
                    "Analysis",
                    "Conclusion",
                  ].map((item, index) => (
                    <div key={item} className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-violet-100 text-xs font-bold text-violet-700">
                        {index + 1}
                      </span>
                      <span className="text-xs text-gray-600">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-gray-100 bg-gray-50/70 px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-violet-600">
              Built for curious minds
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Everything you need to research better
            </h2>
            <p className="mt-4 text-base leading-7 text-gray-500">
              From your first question to a structured report, Deepora helps you
              organize your research in one workspace.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.title}
                  className="rounded-2xl border border-gray-200 bg-white p-7 transition hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100/50"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                    <Icon size={23} />
                  </div>
                  <h3 className="mt-6 text-lg font-bold">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-br from-violet-700 to-blue-700 px-6 py-14 text-center text-white sm:px-12 sm:py-16">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Your next big discovery starts here.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-violet-100 sm:text-base">
            Start exploring your ideas with an AI-powered research workspace.
          </p>
          <div className="mt-8 flex justify-center">
            <AuthControls />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 px-5 py-7 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <p className="text-lg font-extrabold">
            Deepora<span className="text-violet-600">.</span>
          </p>
          <p className="text-xs text-gray-400">
            © 2026 Deepora. Research with clarity.
          </p>
        </div>
      </footer>
    </main>
  );
}
