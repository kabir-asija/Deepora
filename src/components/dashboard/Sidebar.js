"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Search,
  History,
  Settings,
  BookOpen,
  Sparkles,
  UserRound,
  Crown,
} from "lucide-react";

const navigation = [
  {
    name: "Overview",
    href: "/dashboard",
    icon: LayoutDashboard,
  }, 
  {
    name: "New Research",
    href: "/dashboard/new",
    icon: Search,
  },
  {
    name: "Research History",
    href: "/dashboard/history",
    icon: History,
  },
   {
    name: "My Profile",
    href: "/dashboard/profile",
    icon: UserRound,
  },
  {
    name: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
  {
  name: "Plans & Pricing",
  href: "/dashboard/plans",
  icon: Crown,
},
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-gray-200 bg-white">
      {/* Logo */}
      <div className="flex h-20 items-center gap-3 border-b border-gray-100 px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-700 text-white">
          <Sparkles size={22} />
        </div>

        <div>
          <h1 className="text-xl font-bold tracking-tight text-gray-900">
            Deepora
          </h1>
          <p className="text-xs text-gray-400">
            AI Research Workspace
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 px-4 py-7">
        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
          Workspace
        </p>

        <nav className="space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;

            const active =
              pathname === item.href ||
              (item.href !== "/dashboard" &&
                pathname.startsWith(item.href));

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                  active
                    ? "bg-purple-50 text-purple-700"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <Icon size={19} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="mt-10 rounded-2xl bg-gradient-to-br from-purple-700 to-indigo-700 p-4 text-white">
          <Sparkles size={22} />

          <h3 className="mt-4 font-semibold">
            Research without limits
          </h3>

          <p className="mt-2 text-xs leading-5 text-purple-100">
            Discover insights faster with your AI-powered research assistant.
          </p>

          <p className="mt-4 text-xs font-medium text-purple-100">
            Deepora AI
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-100 p-4">
        <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-3">
          <BookOpen size={19} className="text-purple-700" />
          <div>
            <p className="text-sm font-medium text-gray-800">
              Free Workspace
            </p>
            <p className="text-xs text-gray-400">
              Your research starts here
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
