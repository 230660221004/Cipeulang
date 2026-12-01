'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useMonitoring } from '@/context/MonitoringContext';

export default function HomePage() {
  const { user, isLoaded } = useMonitoring();
  const router = useRouter();

  useEffect(() => {
    if (!isLoaded) return;
    if (!user) {
      router.replace('/login');
    } else {
      router.replace(user.role === 'guru' ? '/guru' : '/ortu');
    }
  }, [user, isLoaded, router]);

  return (
    <div className="flex min-h-screen items-center justify-center text-sm text-slate-500">
      Memuat aplikasi SD Cipelang...
    </div>
  );
}