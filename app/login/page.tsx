'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useMonitoring } from '@/context/MonitoringContext';
import { GraduationCap, Lock, User as UserIcon } from 'lucide-react';

export default function LoginPage() {
  const { login } = useMonitoring();
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const user = login(username, password);
    if (!user) {
      setError('Nama pengguna atau kata sandi salah.');
      return;
    }
    router.push(user.role === 'guru' ? '/guru' : '/ortu');
  };

  const quickFill = (u: string, p: string) => {
    setUsername(u);
    setPassword(p);
    setError('');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] p-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200/80 bg-white p-8 shadow-xs">
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-xs">
            <GraduationCap className="h-6 w-6" />
          </div>
          <h1 className="text-xl font-bold text-slate-900">Monitoring Belajar Siswa</h1>
          <p className="mt-1 text-sm text-slate-500">SD Cipelang · Portal Guru & Orang Tua</p>
        </div>

        {error && (
          <div className="mb-4 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Nama Pengguna
            </label>
            <div className="relative">
              <UserIcon className="absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Masukkan username"
                className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pr-3 pl-9 text-sm outline-none focus:border-indigo-500 focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Kata Sandi
            </label>
            <div className="relative">
              <Lock className="absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pr-3 pl-9 text-sm outline-none focus:border-indigo-500 focus:bg-white"
              />
            </div>
          </div>

          <button
            type="submit"
            className="h-10 w-full rounded-lg bg-indigo-600 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
          >
            Masuk
          </button>
        </form>

        <div className="mt-6 rounded-xl border border-slate-100 bg-slate-50/80 p-3.5 text-xs text-slate-600">
          <p className="mb-2 font-semibold text-slate-700">Akun contoh untuk demo (klik untuk isi):</p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => quickFill('guru', 'guru123')}
              className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-medium text-indigo-600 hover:bg-indigo-50"
            >
              Guru (guru)
            </button>
            <button
              type="button"
              onClick={() => quickFill('ortu1', 'ortu123')}
              className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-medium text-emerald-700 hover:bg-emerald-50"
            >
              Ortu Ahmad (ortu1)
            </button>
            <button
              type="button"
              onClick={() => quickFill('ortu3', 'ortu123')}
              className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-medium text-amber-700 hover:bg-amber-50"
            >
              Ortu Rafi (ortu3)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}