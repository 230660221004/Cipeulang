'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useMonitoring } from '@/context/MonitoringContext';
import {
  BULAN,
  BULAN_LABEL,
  BULAN_PENUH,
  MAPEL,
  SEED,
  WARNA_MAPEL,
  bulanTerakhir,
  fmtAngka,
  hitungTren,
  mean,
  rataBulan,
  selisihTeks,
} from '@/data/MonitoringData';
import {
  Users,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  ArrowUpRight,
  ArrowDownRight,
  Search,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';

export default function GuruDashboardPage() {
  const { db } = useMonitoring();
  const [cari, setCari] = useState('');

  const aktifDb = db?.siswa?.length ? db : SEED;
  const bt = bulanTerakhir(aktifDb);
  const rataKelas = mean(
    aktifDb.siswa.map((s) => rataBulan(aktifDb, s.id, bt)).filter((v): v is number => v !== null)
  );
  const menurunList = aktifDb.siswa.filter((s) => hitungTren(aktifDb, s.id).status === 'bad');
  const terisiCount = aktifDb.siswa.filter((s) => Boolean(aktifDb.evaluasi[s.id])).length;

  const dataLineKelas = BULAN.map((b) => {
    const row: Record<string, string | number | null> = { bulan: BULAN_LABEL[b] };
    MAPEL.forEach((m) => {
      const vals = aktifDb.siswa
        .map((s) => aktifDb.nilai[s.id]?.[b]?.[m])
        .filter((v): v is number => typeof v === 'number');
      const avg = mean(vals);
      row[m] = avg !== null ? Number(avg.toFixed(1)) : null;
    });
    return row;
  });

  const dataBarMapel = MAPEL.map((m) => {
    const vals = aktifDb.siswa
      .map((s) => aktifDb.nilai[s.id]?.[bt]?.[m])
      .filter((v): v is number => typeof v === 'number');
    const avg = mean(vals);
    return {
      mapel: m === 'Bahasa Indonesia' ? 'B. Indo' : m,
      nilai: avg !== null ? Number(avg.toFixed(1)) : 0,
    };
  });

  const siswaFiltered = aktifDb.siswa.filter((s) =>
    s.nama.toLowerCase().includes(cari.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* 1. Baris KPI Cards (4 Kolom) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-2xs">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
            <Users className="h-4 w-4 text-slate-400" />
            Jumlah Siswa
          </div>
          <div className="mt-3 flex items-baseline gap-2.5">
            <span className="text-2xl font-bold text-slate-900">{aktifDb.siswa.length}</span>
            <span className="inline-flex items-center rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
              Aktif
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-400">Kelas 4 SD Cipelang</p>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-2xs">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
            <TrendingUp className="h-4 w-4 text-slate-400" />
            Rata-rata Kelas
          </div>
          <div className="mt-3 flex items-baseline gap-2.5">
            <span className="text-2xl font-bold text-slate-900">{fmtAngka(rataKelas)}</span>
            <span className="inline-flex items-center gap-0.5 rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
              {BULAN_LABEL[bt]} <ArrowUpRight className="h-3 w-3" />
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-400">Rekap {BULAN_PENUH[bt]}</p>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-2xs">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
            <AlertTriangle className="h-4 w-4 text-slate-400" />
            Nilai Menurun
          </div>
          <div className="mt-3 flex items-baseline gap-2.5">
            <span className="text-2xl font-bold text-slate-900">{menurunList.length}</span>
            <span
              className={`inline-flex items-center gap-0.5 rounded-md px-2 py-0.5 text-xs font-medium ${
                menurunList.length > 0
                  ? 'bg-rose-50 text-rose-700'
                  : 'bg-emerald-50 text-emerald-700'
              }`}
            >
              {menurunList.length > 0 ? (
                <>
                  Perlu tindak lanjut <ArrowDownRight className="h-3 w-3" />
                </>
              ) : (
                'Aman'
              )}
            </span>
          </div>
          <p className="mt-1 truncate text-xs text-slate-400">
            {menurunList.length > 0
              ? menurunList.map((s) => s.nama).join(', ')
              : 'Semua siswa stabil/naik'}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-2xs">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
            <CheckCircle2 className="h-4 w-4 text-slate-400" />
            Evaluasi Terisi
          </div>
          <div className="mt-3 flex items-baseline gap-2.5">
            <span className="text-2xl font-bold text-slate-900">
              {terisiCount} / {aktifDb.siswa.length}
            </span>
            <span className="inline-flex items-center rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700">
              {Math.round((terisiCount / aktifDb.siswa.length) * 100)}%
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            {aktifDb.siswa.length - terisiCount} siswa belum diisi
          </p>
        </div>
      </div>

      {/* 2. Baris Grafik Tengah */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-2xs lg:col-span-2">
          <div className="mb-4">
            <h2 className="text-base font-bold text-slate-900">Tren Nilai Rata-Rata Kelas</h2>
            <p className="text-xs text-slate-500">
              Perkembangan nilai tiap mata pelajaran Agustus – November 2026
            </p>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dataLineKelas} margin={{ top: 5, right: 16, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="bulan" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
                <YAxis domain={[50, 100]} axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
                <Tooltip contentStyle={{ borderRadius: '10px', border: '1px solid #E2E8F0', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
                {MAPEL.map((m) => (
                  <Line
                    key={m}
                    type="monotone"
                    dataKey={m}
                    stroke={WARNA_MAPEL[m]}
                    strokeWidth={2.2}
                    dot={{ r: 3 }}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-2xs">
          <div className="mb-4">
            <h2 className="text-base font-bold text-slate-900">Perbandingan Mapel</h2>
            <p className="text-xs text-slate-500">Rata-rata {BULAN_PENUH[bt]}</p>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataBarMapel} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="mapel" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
                <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
                <Tooltip contentStyle={{ borderRadius: '10px', border: '1px solid #E2E8F0', fontSize: '12px' }} />
                <Bar dataKey="nilai" fill="#4F46E5" radius={[6, 6, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 3. Tabel Daftar Siswa */}
      <div id="siswa" className="rounded-xl border border-slate-200/80 bg-white shadow-2xs">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-bold text-slate-900">Daftar Siswa Kelas 4</h2>
            <p className="text-xs text-slate-500">
              Siswa dengan nilai menurun ditandai merah agar cepat ditindaklanjuti
            </p>
          </div>
          <div className="relative">
            <Search className="absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={cari}
              onChange={(e) => setCari(e.target.value)}
              placeholder="Cari nama siswa..."
              className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pr-3 pl-9 text-sm outline-none focus:border-indigo-500 focus:bg-white sm:w-60"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-xs font-medium text-slate-400">
                <th className="px-5 py-3.5">Nama Siswa</th>
                <th className="px-5 py-3.5">Kelas</th>
                <th className="px-5 py-3.5">Rata-rata ({BULAN_LABEL[bt]})</th>
                <th className="px-5 py-3.5">Tren Nilai</th>
                <th className="px-5 py-3.5">Evaluasi</th>
                <th className="px-5 py-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {siswaFiltered.map((s) => {
                const t = hitungTren(aktifDb, s.id);
                const sudahEv = Boolean(aktifDb.evaluasi[s.id]);
                return (
                  <tr key={s.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5">
                      <Link
                        href={`/guru/siswa/${s.id}`}
                        className="font-semibold text-slate-800 hover:text-indigo-600"
                      >
                        {s.nama}
                      </Link>
                    </td>
                    <td className="px-5 py-3.5 text-slate-600">{s.kelas}</td>
                    <td className="px-5 py-3.5 font-semibold text-slate-800">
                      {fmtAngka(rataBulan(aktifDb, s.id, bt))}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium ${
                          t.status === 'good'
                            ? 'bg-emerald-50 text-emerald-700'
                            : t.status === 'bad'
                            ? 'bg-rose-50 text-rose-700'
                            : t.status === 'warn'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {t.label}{' '}
                        {t.label !== 'Belum cukup data' ? `(${selisihTeks(t.selisih)})` : ''}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      {sudahEv ? (
                        <span className="inline-flex rounded-md bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                          Sudah diisi
                        </span>
                      ) : (
                        <span className="inline-flex rounded-md bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700">
                          Belum diisi
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <Link
                        href={`/guru/siswa/${s.id}`}
                        className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                      >
                        Kelola
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}