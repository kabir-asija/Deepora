
import { UserProfile } from "@clerk/nextjs";

export const instant = false;

export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          My Profile
        </h1>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Manage your personal information and account security.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-3 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-6">
        <UserProfile routing="hash" />
      </div>
    </div>
  );
}
