'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { supabaseAdmin } from './supabase';

export default function AdminGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const checkAdmin = async () => {
      try {
        const { data: { user }, error } = await supabaseAdmin.auth.getUser();
        if (error || !user) {
          if (pathname !== '/login') {
            router.replace('/login');
          }
          return;
        }
        const { data: profile } = await supabaseAdmin.from('profiles').select('is_admin').eq('id', user.id).single();
        setIsAdmin(profile?.is_admin ?? false);
      } catch (_) {
        if (pathname !== '/login') {
          router.replace('/login');
        }
      } finally {
        setLoading(false);
      }
    };
    checkAdmin();
  }, [router, pathname]);

  if (loading) return <div className="h-screen flex items-center justify-center">Loading…</div>;
  if (!isAdmin && pathname !== '/login') return <div className="p-4 text-center">Admin access required</div>;
  return <>{children}</>;
}
