
import Link from "next/link";
import {
  Settings,
  UserRound,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import ResearchPreferences from "@/components/dashboard/research-preferences";
import UsageCard from "@/components/dashboard/usage-card";

export const instant = false;

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Settings
        </h1>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Manage your Deepora account and research preferences.
        </p>
      </div>
      {/* Current Plan & Usage */}
<section className="mb-8">
  <UsageCard />
</section>
        <ResearchPreferences />

      <div className="grid gap-5 sm:grid-cols-2">
        <Link
          href="/dashboard/profile"
          className="group rounded-2xl border border-gray-200 bg-white p-6 transition hover:border-purple-300 hover:shadow-md dark:border-gray-800 dark:bg-gray-900"
        >
          <UserRound className="text-purple-700" size={28} />

          <h2 className="mt-5 font-bold text-gray-900 dark:text-white">
            My Profile
          </h2>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Update your personal information, email and account details.
          </p>

          <span className="mt-5 inline-block text-sm font-semibold text-purple-700 dark:text-purple-400">
            Manage Profile →
          </span>
        </Link>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <ShieldCheck className="text-green-600" size={28} />

          <h2 className="mt-5 font-bold text-gray-900 dark:text-white">
            Account Security
          </h2>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Manage passwords, authentication and security through Clerk.
          </p>

          <Link
            href="/dashboard/profile"
            className="mt-5 inline-block text-sm font-semibold text-purple-700 dark:text-purple-400"
          >
            Manage Security →
          </Link>
        </div>

     

        <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <Settings className="text-blue-600" size={28} />

          <h2 className="mt-5 font-bold text-gray-900 dark:text-white">
            Application
          </h2>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Additional application preferences and notifications will be available here.
          </p>

          <span className="mt-5 inline-block text-xs font-medium text-gray-400">
            Coming soon
          </span>
        </div>
      </div>
    </div>
  );
}
