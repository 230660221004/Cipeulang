'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useMonitoring } from '@/context/MonitoringContext';
import {
  LayoutDashboard,
  Users,
  FileText,
  GraduationCap,
  LogOut,
  RotateCcw,
} from 'lucide-react';

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout, resetDemo } = useMonitoring();

  if (!user) return null;

  const isGuru = user.role === 'guru';

  const navItems = isGuru
    ? [
        { name: 'Dashboard Kelas', href: '/guru', icon: LayoutDashboard },
        { name: 'Daftar Siswa', href: '/guru#siswa', icon: Users },
        { name: 'Contoh Laporan', href: '/laporan/s1', icon: FileText },
      ]
    : [
        { name: 'Perkembangan Anak', href: '/ortu', icon: LayoutDashboard },
        { name: 'Laporan Evaluasi', href: `/laporan/${user.siswaId}`, icon: FileText },
      ];

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const inisial = user.nama
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  return (
    <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-slate-200/80 bg-white p-4 md:flex print:hidden">
      <div>
        {/* Brand Sekolah */}
        <div className="mb-6 flex items-center gap-2.5 px-2 pt-1">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold leading-none text-slate-900">SD Cipelang</p>
            <p className="mt-1 text-[11px] text-slate-500">Monitoring Belajar</p>
          </div>
        </div>

        {/* Menu Navigasi */}
        <div className="mb-2 px-2 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
          Workspace
        </div>
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                  active
                    ? 'bg-slate-100 font-semibold text-slate-900'
                    : 'font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon className="h-4 w-4 text-slate-500" />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {isGuru && (
          <div className="mt-6">
            <div className="mb-2 px-2 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
              Pengaturan Demo
            </div>
            <button
              onClick={() => {
                if (confirm('Kembalikan semua data nilai dan evaluasi ke contoh awal?')) {
                  resetDemo();
                }
              }}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            >
              <RotateCcw className="h-4 w-4 text-slate-400" />
              Reset Data Demo
            </button>
          </div>
        )}
      </div>

      {/* Profil Pengguna Bawah */}
      <div className="border-t border-slate-100 pt-4">
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
              {inisial}
            </div>
            <div className="truncate">
              <p className="truncate text-sm font-semibold text-slate-800">{user.nama}</p>
              <p className="truncate text-xs text-slate-500">
                {user.info || (user.role === 'ortu' ? 'Orang Tua Siswa' : 'Guru')}
              </p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            title="Keluar"
            className="ml-2 rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}