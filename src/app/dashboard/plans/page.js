
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Check,
  Sparkles,
  Crown,
  ArrowLeft,
  Zap,
  ShieldCheck,
  Infinity,
  X,
} from "lucide-react";

const plans = [
  {
    name: "Free",
    description: "Everything you need to get started with AI research.",
    price: "₹0",
    period: "forever",
    icon: Zap,
    featured: false,
    features: [
      "5 research projects per month",
      "AI-generated research plans",
      "Detailed research reports",
      "Research history",
      "PDF report export",
      "Standard research depth",
    ],
  },
  {
    name: "Pro",
    description: "More room to explore ideas and conduct research.",
    price: "Coming soon",
    period: "Pricing not finalized",
    icon: Crown,
    featured: true,
    features: [
      "100 research projects per month",
      "Everything in Free",
      "Higher research limits",
      "Quick, Standard and Deep research",
      "Advanced features (planned)",
      "Future premium capabilities",
    ],
  },
];

export default function PlansPage() {
  const [showModal, setShowModal] = useState(false);

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 dark:bg-gray-950 sm:px-6">
      <div className="mx-auto max-w-6xl">

        {/* Back navigation */}
        <Link
          href="/dashboard"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-purple-700 dark:text-gray-400"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </Link>

        {/* Header */}
        <section className="mx-auto mb-12 max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-2 text-xs font-bold text-purple-700 dark:bg-purple-900/30 dark:text-purple-300">
            <Sparkles size={15} />
            SIMPLE AND TRANSPARENT PLANS
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
            Choose your research
            <span className="block text-purple-700 dark:text-purple-400">
              experience
            </span>
          </h1>

          <p className="mt-5 text-sm leading-7 text-gray-500 dark:text-gray-400 sm:text-base">
            Start for free and explore everything Deepora has to offer.
            More powerful research capabilities are coming soon.
          </p>
        </section>

        {/* Plans */}
        <section className="grid gap-7 md:grid-cols-2">

          {plans.map((plan) => {
            const Icon = plan.icon;

            return (
              <article
                key={plan.name}
                className={`relative flex flex-col rounded-3xl border p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl sm:p-9 ${
                  plan.featured
                    ? "border-purple-500 bg-white ring-2 ring-purple-100 dark:bg-gray-900 dark:ring-purple-900"
                    : "border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900"
                }`}
              >
                {plan.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-purple-700 px-5 py-1.5 text-xs font-bold text-white">
                    COMING SOON
                  </span>
                )}

                <div className="flex items-center justify-between">
                  <div
                    className={`rounded-2xl p-3 ${
                      plan.featured
                        ? "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300"
                        : "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                    }`}
                  >
                    <Icon size={25} />
                  </div>

                  {plan.featured && (
                    <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-bold text-purple-700 dark:bg-purple-900/40 dark:text-purple-300">
                      PRO
                    </span>
                  )}
                </div>

                <h2 className="mt-6 text-2xl font-bold text-gray-900 dark:text-white">
                  {plan.name}
                </h2>

                <p className="mt-2 min-h-12 text-sm leading-6 text-gray-500 dark:text-gray-400">
                  {plan.description}
                </p>

                <div className="mt-7">
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">
                    {plan.price}
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    {plan.period}
                  </p>
                </div>

                <div className="my-7 h-px bg-gray-100 dark:bg-gray-800" />

                <p className="mb-5 text-sm font-bold text-gray-900 dark:text-white">
                  What's included
                </p>

                <ul className="flex-1 space-y-4">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-300"
                    >
                      <span className="mt-0.5 rounded-full bg-green-100 p-1 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                        <Check size={13} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                {plan.featured ? (
                  <button
                    onClick={() => setShowModal(true)}
                    className="mt-9 flex w-full items-center justify-center gap-2 rounded-xl bg-purple-700 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-purple-800"
                  >
                    <Crown size={17} />
                    Upgrade to Pro
                  </button>
                ) : (
                  <Link
                    href="/dashboard/new"
                    className="mt-9 flex w-full items-center justify-center gap-2 rounded-xl border border-gray-300 px-5 py-3.5 text-sm font-bold text-gray-700 transition hover:border-purple-400 hover:text-purple-700 dark:border-gray-700 dark:text-gray-200"
                  >
                    <Zap size={17} />
                    Continue with Free
                  </Link>
                )}
              </article>
            );
          })}

        </section>

        {/* Footer note */}
        <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-gray-200 bg-white p-5 text-center dark:border-gray-800 dark:bg-gray-900">
          <ShieldCheck className="mx-auto mb-3 text-purple-600" size={25} />

          <h3 className="font-bold text-gray-900 dark:text-white">
            No payment required
          </h3>

          <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">
            Deepora Pro is currently a preview. No charges, subscriptions
            or automatic account upgrades are available yet.
          </p>
        </div>

        {/* Coming soon modal */}
        {showModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="upgrade-title"
              className="relative w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl dark:bg-gray-900"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                onClick={() => setShowModal(false)}
                aria-label="Close dialog"
                className="absolute right-5 top-5 rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-900 dark:hover:bg-gray-800"
              >
                <X size={19} />
              </button>

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300">
                <Crown size={30} />
              </div>

              <h2
                id="upgrade-title"
                className="mt-6 text-2xl font-bold text-gray-900 dark:text-white"
              >
                Pro is coming soon!
              </h2>

              <p className="mt-3 text-sm leading-7 text-gray-500 dark:text-gray-400">
                We're working on bringing Deepora Pro to you.
                Paid upgrades aren't available yet, but you can
                continue enjoying the Free plan.
              </p>

              <button
                onClick={() => setShowModal(false)}
                className="mt-7 w-full rounded-xl bg-purple-700 px-5 py-3 font-semibold text-white transition hover:bg-purple-800"
              >
                Got it
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
