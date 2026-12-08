
"use client";

import {
  useAuth,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";

export default function AuthControls() {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) {
    return (
      <div className="flex items-center gap-2">
        <div className="h-10 w-20 animate-pulse rounded-full bg-gray-200" />
        <div className="h-10 w-24 animate-pulse rounded-full bg-gray-200" />
      </div>
    );
  }

  if (isSignedIn) {
    return (
      <div className="flex shrink-0 items-center gap-3">
        <a
          href="/dashboard"
          className="whitespace-nowrap rounded-full bg-purple-50 px-4 py-2.5 text-sm font-semibold text-purple-700"
        >
          Dashboard
        </a>
        <UserButton />
      </div>
    );
  }

  return (
    <div className="flex shrink-0 flex-nowrap items-center gap-2 sm:gap-3">
      <SignInButton mode="modal" forceRedirectUrl="/dashboard">
        <button
          type="button"
          className="h-10 whitespace-nowrap rounded-full border border-gray-300 bg-white px-4 text-sm font-semibold text-gray-800 hover:bg-gray-100 sm:px-6"
        >
          Login
        </button>
      </SignInButton>

      <SignUpButton mode="modal" forceRedirectUrl="/dashboard">
        <button
          type="button"
          className="h-10 whitespace-nowrap rounded-full bg-purple-700 px-4 text-sm font-semibold text-white hover:bg-purple-800 sm:px-6"
        >
          Sign Up
        </button>
      </SignUpButton>
    </div>
  );
}
