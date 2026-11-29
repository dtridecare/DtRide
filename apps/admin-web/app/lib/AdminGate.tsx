'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabaseAdmin } from './supabase';

export default function AdminGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const checkAdmin = async () => {
      try {
        const { data: { user }, error } = await supabaseAdmin.auth.getUser();
        if (error || !user) {
          router.replace('/login');
          return;
        }
        const { data: profile } = await supabaseAdmin.from('profiles').select('is_admin').eq('id', user.id).single();
        setIsAdmin(profile?.is_admin ?? false);
      } catch (_) {
        router.replace('/login');
      } finally {
        setLoading(false);
      }
    };
    checkAdmin();
  }, [router]);

  if (loading) return <div className="h-screen flex items-center justify-center">Loading…</div>;
  if (!isAdmin) return <div className="p-4 text-center">Admin access required</div>;
  return <>{children}</>;
}
