'use client';

import { signOut, useSession } from 'next-auth/react';
import { Avatar } from '@/components/atoms/Avatar';
import { Button } from '@/components/atoms/Button';

export function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="bg-white/80 backdrop-blur border-b border-slate-200 px-6 py-3 flex items-center justify-between">
      <span className="font-semibold text-slate-900 text-lg">TaskTracker</span>
      <div className="flex items-center gap-3">
        <Avatar name={session?.user?.name ?? session?.user?.email} size="sm" />
        <span className="text-sm text-slate-600 hidden sm:block">
          {session?.user?.name ?? session?.user?.email}
        </span>
        <Button variant="secondary" onClick={() => signOut({ callbackUrl: '/login' })}>
          Logout
        </Button>
      </div>
    </nav>
  );
}
