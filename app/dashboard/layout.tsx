'use client';

import { UserButton } from "@clerk/nextjs";
import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/dashboard" className="text-xl font-bold text-green-600">
                NutriRwanda Dashboard
              </Link>
              <div className="hidden md:ml-10 md:flex md:space-x-8">
                <Link href="/dashboard/meals" className="text-gray-700 hover:text-green-600 px-3 py-2 text-sm font-medium">
                  My Meals
                </Link>
                <Link href="/dashboard/profile" className="text-gray-700 hover:text-green-600 px-3 py-2 text-sm font-medium">
                  Profile
                </Link>
                <Link href="/dashboard/settings" className="text-gray-700 hover:text-green-600 px-3 py-2 text-sm font-medium">
                  Settings
                </Link>
              </div>
            </div>
            <div className="flex items-center">
              <UserButton afterSignOutUrl="/" />
            </div>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}
