
import { auth } from "@clerk/nextjs/server";
import { syncUser } from "@/lib/db/sync-user";
import DashboardHeader from "@/components/dashboard/dashboard-header";
import Sidebar from "@/components/dashboard/Sidebar";

export const instant = false;

export default async function DashboardLayout({ children }) {
  await auth.protect();

  const user = await syncUser();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      <div className="min-h-screen lg:pl-64">
        <DashboardHeader name={user.name} />

        <main className="p-5 sm:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
