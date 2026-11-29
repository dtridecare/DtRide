'use client';

import './globals.css';
import AdminLayout from './components/admin-layout';
import AdminGate from './lib/AdminGate';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

export const dynamic = 'force-dynamic';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => setMounted(true), []);

  if (!mounted) return <></>;

  const isLogin = pathname === '/login';

  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased">
        <AdminGate>
          {!isLogin ? <AdminLayout>{children}</AdminLayout> : children}
        </AdminGate>
      </body>
    </html>
  );
}
