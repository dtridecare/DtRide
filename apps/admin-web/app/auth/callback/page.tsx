'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

// Landing page for magic-link / OAuth redirects.
// Supabase sets the session cookie during the redirect, so we bounce
// straight to the dashboard without an extra session check.
export default function AuthCallback() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/dashboard');
  }, [router]);
  return <p className="text-sm text-slate-500">Signing you in…</p>;
}
