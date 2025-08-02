'use client';

import { UserButton } from "@clerk/nextjs";
import Link from "next/link";

export default function UserButtonWrapper() {
  return (
    <div className="flex items-center gap-4">
      <UserButton 
        afterSignOutUrl="/"
        appearance={{
          elements: {
            userButtonAvatarBox: 'w-10 h-10',
            userButtonPopoverCard: 'shadow-lg rounded-xl',
          },
        }}
      />
    </div>
  );
}
