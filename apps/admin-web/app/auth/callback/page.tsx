'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

// Landing page for magic-link / OAuth redirects.
// Supabase sets the session cookie during the redirect; wait a tick so it
// is persisted before bouncing to the dashboard.
export default function AuthCallback() {
  const router = useRouter();
  useEffect(() => {
    const t = setTimeout(() => router.replace('/dashboard'), 300);
    return () => clearTimeout(t);
  }, [router]);
  return <p className="text-sm text-slate-500">Signing you in…</p>;
}
