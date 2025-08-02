'use client';

import { UserProfile } from "@clerk/nextjs";

export default function ProfilePage() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white shadow rounded-lg p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Your Profile</h1>
        <div className="w-full">
          <UserProfile 
            path="/dashboard/profile"
            routing="path"
            appearance={{
              elements: {
                card: 'shadow-none w-full',
                navbar: 'hidden',
                navbarMobileMenuButton: 'hidden',
                headerTitle: 'text-xl font-bold text-gray-900',
                headerSubtitle: 'text-gray-600',
                formButtonPrimary: 'bg-green-600 hover:bg-green-700',
                footerActionLink: 'text-green-600 hover:text-green-700',
              },
            }}
          />
        </div>
      </div>
      
      <div className="mt-6 bg-white shadow rounded-lg p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Account Settings</h2>
        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-medium text-gray-700">Email Notifications</h3>
            <p className="text-sm text-gray-500">Manage your email notification preferences</p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-700">Connected Accounts</h3>
            <p className="text-sm text-gray-500">Manage your connected social accounts</p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-700">Delete Account</h3>
            <p className="text-sm text-gray-500">Permanently delete your account and data</p>
          </div>
        </div>
      </div>
    </div>
  );
}
