'use client';

import Link from 'next/link';
import { useMonitoring } from '@/context/MonitoringContext';
import {
  BULAN,
  BULAN_LABEL,
  MAPEL,
  PERIODE,
  SEED,
  bulanTerakhir,
  fmtAngka,
  hitungTren,
  rataBulan,
  selisihTeks,
} from '@/data/MonitoringData';
import { SiswaLineChart } from '@/components/dashboard/SiswaLineChart';
import { AlertTriangle, Award, FileText, TrendingUp } from 'lucide-react';

export default function OrtuDashboardPage() {
  const { db, user } = useMonitoring();

  const aktifDb = db?.siswa?.length ? db : SEED;
  const targetSiswaId = user?.siswaId || 's1';
  const siswa = aktifDb.siswa.find((s) => s.id === targetSiswaId);

  if (!siswa) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
        Data anak belum terhubung dengan akun ini. Silakan{' '}
        <Link href="/login" className="font-semibold text-indigo-600 underline">
          login ulang
        </Link>
        .
      </div>
    );
  }

  const bt = bulanTerakhir(aktifDb);
  const tren = hitungTren(aktifDb, siswa.id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Perkembangan Belajar {siswa.nama}</h1>
        <p className="text-xs text-slate-500">
          Kelas {siswa.kelas} · {PERIODE}
        </p>
      </div>

      {tren.status === 'bad' && (
        <div className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs text-rose-800">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
          <div>
            <p className="font-bold">Perhatian: Nilai {siswa.nama} menurun dibanding bulan lalu.</p>
            <p className="mt-0.5">
              Silakan baca saran dukungan belajar di rumah pada halaman laporan evaluasi dan hubungi
              wali kelas bila perlu.
            </p>
          </div>
        </div>
      )}

      {/* 3 KPI Cards Orang Tua */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-2xs">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
            <Award className="h-4 w-4 text-slate-400" />
            Rata-rata {BULAN_LABEL[bt]}
          </div>
          <div className="mt-3 text-2xl font-bold text-slate-900">
            {fmtAngka(rataBulan(aktifDb, siswa.id, bt))}
          </div>
          <p className="mt-1 text-xs text-slate-400">Nilai rata-rata 4 mapel utama</p>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-2xs">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
            <TrendingUp className="h-4 w-4 text-slate-400" />
            Tren Dibanding Bulan Lalu
          </div>
          <div className="mt-3 flex items-center gap-2">
            <span
              className={`inline-flex rounded-md px-2.5 py-1 text-xs font-semibold ${
                tren.status === 'good'
                  ? 'bg-emerald-50 text-emerald-700'
                  : tren.status === 'bad'
                  ? 'bg-rose-50 text-rose-700'
                  : tren.status === 'warn'
                  ? 'bg-amber-50 text-amber-700'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              {tren.label} ({selisihTeks(tren.selisih)})
            </span>
          </div>
          <p className="mt-1.5 text-xs text-slate-400">Perbandingan Oktober ke November</p>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-2xs">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
            <FileText className="h-4 w-4 text-slate-400" />
            Laporan Evaluasi Guru
          </div>
          <div className="mt-3">
            <Link
              href={`/laporan/${siswa.id}`}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              Buka Laporan Lengkap
            </Link>
          </div>
          <p className="mt-1.5 text-xs text-slate-400">Catatan & saran pendampingan</p>
        </div>
      </div>

      {/* Grafik Perkembangan */}
      <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-2xs">
        <h2 className="mb-1 text-base font-bold text-slate-900">Grafik Nilai per Bulan</h2>
        <p className="mb-4 text-xs text-slate-500">Perkembangan hasil ulangan harian tiap mata pelajaran</p>
        <SiswaLineChart db={aktifDb} siswaId={siswa.id} />
      </div>

      {/* Tabel Rincian Nilai */}
      <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-2xs">
        <h2 className="mb-4 text-base font-bold text-slate-900">Rincian Nilai Ulangan Harian</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-xs font-medium text-slate-400">
                <th className="py-3 pr-4">Mata Pelajaran</th>
                {BULAN.map((b) => (
                  <th key={b} className="px-4 py-3 text-right">
                    {BULAN_LABEL[b]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MAPEL.map((m) => (
                <tr key={m}>
                  <td className="py-3 pr-4 font-semibold text-slate-800">{m}</td>
                  {BULAN.map((b) => {
                    const v = aktifDb.nilai[siswa.id]?.[b]?.[m];
                    return (
                      <td key={b} className="px-4 py-3 text-right text-slate-700">
                        {typeof v === 'number' ? v : '–'}
                      </td>
                    );
                  })}
                </tr>
              ))}
              <tr className="bg-slate-50/70 font-bold text-slate-900">
                <td className="py-3 pr-4">Rata-rata</td>
                {BULAN.map((b) => (
                  <td key={b} className="px-4 py-3 text-right">
                    {fmtAngka(rataBulan(aktifDb, siswa.id, b))}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}