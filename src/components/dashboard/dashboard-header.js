
"use client";

import { UserButton } from "@clerk/nextjs";
import { Bell, Search } from "lucide-react";

export default function DashboardHeader({ name }) {
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-gray-200 bg-white/90 px-8 backdrop-blur">
      <div>
        <p className="text-sm text-gray-400">
          Workspace / Overview
        </p>
        <h2 className="text-lg font-semibold text-gray-900">
          Dashboard
        </h2>
      </div>

      <div className="flex items-center gap-5">
        <button
          aria-label="Search"
          className="rounded-xl p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
        >
          <Search size={20} />
        </button>

        <button
          aria-label="Notifications"
          className="rounded-xl p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
        >
          <Bell size={20} />
        </button>

        <div className="hidden text-right sm:block">
          <p className="text-sm font-semibold text-gray-900">
            {name}
          </p>
          <p className="text-xs text-gray-400">
            Personal workspace
          </p>
        </div>

        <UserButton />
      </div>
    </header>
  );
}
