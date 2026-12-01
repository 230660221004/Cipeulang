'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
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
import { ArrowLeft, ClipboardEdit, FileText, Save } from 'lucide-react';

export default function DetailSiswaPage() {
  const params = useParams();
  const router = useRouter();
  const { db, simpanNilaiSiswa } = useMonitoring();
  const id = String(params.id);

  const aktifDb = db?.siswa?.length ? db : SEED;
  const siswa = aktifDb.siswa.find((s) => s.id === id);

  const [bulanPilih, setBulanPilih] = useState<string>(bulanTerakhir(aktifDb));
  const [nilaiInput, setNilaiInput] = useState<Record<string, string>>(() => {
    const awal: Record<string, string> = {};
    MAPEL.forEach((m) => {
      const val = aktifDb.nilai[id]?.[bulanTerakhir(aktifDb)]?.[m];
      awal[m] = typeof val === 'number' ? String(val) : '';
    });
    return awal;
  });
  const [tersimpan, setTersimpan] = useState(false);

  if (!siswa) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
        Siswa tidak ditemukan.{' '}
        <Link href="/guru" className="font-semibold text-indigo-600 underline">
          Kembali ke Dashboard
        </Link>
      </div>
    );
  }

  const gantiBulan = (bBaru: string) => {
    setBulanPilih(bBaru);
    const baru: Record<string, string> = {};
    MAPEL.forEach((m) => {
      const val = aktifDb.nilai[id]?.[bBaru]?.[m];
      baru[m] = typeof val === 'number' ? String(val) : '';
    });
    setNilaiInput(baru);
  };

  const handleSimpan = (e: React.FormEvent) => {
    e.preventDefault();
    const angkaMapel: Record<string, number> = {};
    MAPEL.forEach((m) => {
      const n = Number(nilaiInput[m]);
      if (!Number.isNaN(n) && nilaiInput[m] !== '') {
        angkaMapel[m] = Math.max(0, Math.min(100, n));
      }
    });
    simpanNilaiSiswa(id, bulanPilih, angkaMapel);
    setTersimpan(true);
    setTimeout(() => setTersimpan(false), 2500);
  };

  const bt = bulanTerakhir(aktifDb);
  const tren = hitungTren(aktifDb, id);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push('/guru')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Kembali
          </button>
          <div>
            <h1 className="text-lg font-bold text-slate-900">{siswa.nama}</h1>
            <p className="text-xs text-slate-500">
              Kelas {siswa.kelas} · {PERIODE}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href={`/guru/evaluasi/${siswa.id}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            <ClipboardEdit className="h-3.5 w-3.5" /> Isi / Edit Evaluasi
          </Link>
          <Link
            href={`/laporan/${siswa.id}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <FileText className="h-3.5 w-3.5" /> Lihat Laporan
          </Link>
        </div>
      </div>

      {/* Ringkasan Singkat */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs">
          <p className="text-xs text-slate-500">Rata-rata {BULAN_LABEL[bt]}</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {fmtAngka(rataBulan(aktifDb, id, bt))}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs">
          <p className="text-xs text-slate-500">Tren Nilai</p>
          <p className="mt-1 text-base font-bold text-slate-900">
            {tren.label} ({selisihTeks(tren.selisih)})
          </p>
        </div>
        <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs">
          <p className="text-xs text-slate-500">Status Evaluasi</p>
          <p className="mt-1 text-base font-bold text-slate-900">
            {aktifDb.evaluasi[id] ? 'Sudah diisi' : 'Belum diisi'}
          </p>
        </div>
      </div>

      {/* Grafik Perkembangan */}
      <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-2xs">
        <h2 className="mb-1 text-base font-bold text-slate-900">Grafik Perkembangan Nilai</h2>
        <p className="mb-4 text-xs text-slate-500">Nilai per mata pelajaran dari Agustus – November 2026</p>
        <SiswaLineChart db={aktifDb} siswaId={id} />
      </div>

      {/* Form Input / Edit Nilai Bulanan */}
      <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-2xs">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">Input / Ubah Nilai Ulangan</h2>
            <p className="text-xs text-slate-500">Pilih bulan lalu isi nilai 0 – 100</p>
          </div>
          <select
            value={bulanPilih}
            onChange={(e) => gantiBulan(e.target.value)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700 outline-none focus:border-indigo-500"
          >
            {BULAN.map((b) => (
              <option key={b} value={b}>
                {BULAN_LABEL[b]} 2026
              </option>
            ))}
          </select>
        </div>

        <form onSubmit={handleSimpan} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MAPEL.map((m) => (
              <div key={m}>
                <label className="mb-1 block text-xs font-semibold text-slate-700">{m}</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={nilaiInput[m] ?? ''}
                  onChange={(e) => setNilaiInput({ ...nilaiInput, [m]: e.target.value })}
                  className="h-10 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-indigo-500"
                />
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              <Save className="h-3.5 w-3.5" /> Simpan Nilai
            </button>
            {tersimpan && (
              <span className="text-xs font-semibold text-emerald-600">
                Nilai berhasil disimpan!
              </span>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}