'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useMonitoring } from '@/context/MonitoringContext';
import { Sidebar } from '@/components/dashboard/Sidebar';
import { PERIODE } from '@/data/MonitoringData';
import { LogOut } from 'lucide-react';

export default function GuruLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoaded, logout } = useMonitoring();
  const router = useRouter();

  useEffect(() => {
    if (!isLoaded) return;
    if (!user || user.role !== 'guru') {
      router.replace('/login');
    }
  }, [user, isLoaded, router]);

  if (!isLoaded || !user || user.role !== 'guru') return null;

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-slate-200/80 bg-white px-6 print:hidden">
          <div>
            <h1 className="text-base font-bold text-slate-900">Portal Guru · Kelas 4</h1>
            <p className="text-xs text-slate-500">{PERIODE}</p>
          </div>
          <button
            onClick={() => {
              logout();
              router.push('/login');
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 md:hidden"
          >
            <LogOut className="h-3.5 w-3.5" /> Keluar
          </button>
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}