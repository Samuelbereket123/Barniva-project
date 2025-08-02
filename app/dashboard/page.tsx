'use client';

import { useUser } from "@clerk/nextjs";
import Link from "next/link";

export default function DashboardPage() {
  const { user } = useUser();
  const firstName = user?.firstName || "User";

  return (
    <div className="space-y-8">
      <div className="bg-white shadow rounded-lg p-6">
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, {firstName}!
        </h1>
        <p className="mt-2 text-gray-600">
          Manage your nutrition plan and track your progress.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link 
              href="/dashboard/meals/generate"
              className="block px-4 py-2 bg-green-600 text-white rounded-md text-center hover:bg-green-700 transition-colors"
            >
              Generate New Meal Plan
            </Link>
            <Link 
              href="/dashboard/meals"
              className="block px-4 py-2 border border-gray-300 rounded-md text-center hover:bg-gray-50 transition-colors"
            >
              View My Meals
            </Link>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-4">
            <p className="text-gray-600">No recent activity yet.</p>
          </div>
        </div>

        {/* Nutrition Summary */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Nutrition Summary</h2>
          <div className="space-y-2">
            <div>
              <p className="text-sm text-gray-500">Daily Calories</p>
              <div className="w-full bg-gray-200 rounded-full h-2.5 mt-1">
                <div 
                  className="bg-green-600 h-2.5 rounded-full" 
                  style={{ 
                    width: '65%',
                    maxWidth: '100%' 
                  }}
                ></div>
              </div>
              <p className="text-sm text-gray-600 mt-1">1,300 of 2,000 kcal</p>
            </div>
            <div className="pt-4">
              <p className="text-sm text-gray-500">Macronutrients</p>
              <div className="mt-2 space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Protein</span>
                  <span className="font-medium">45g</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span>Carbs</span>
                  <span className="font-medium">120g</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span>Fats</span>
                  <span className="font-medium">35g</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
