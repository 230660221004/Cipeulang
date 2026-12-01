'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useMonitoring } from '@/context/MonitoringContext';
import { FORM_EVALUASI, PERIODE, SEED, SKALA } from '@/data/MonitoringData';
import { ArrowLeft, FileText, Save } from 'lucide-react';

export default function FormEvaluasiPage() {
  const params = useParams();
  const router = useRouter();
  const { db, simpanEvaluasiSiswa } = useMonitoring();
  const id = String(params.id);

  const aktifDb = db?.siswa?.length ? db : SEED;
  const siswa = aktifDb.siswa.find((s) => s.id === id);

  const [formData, setFormData] = useState<Record<string, string>>({});
  const [tersimpan, setTersimpan] = useState(false);

  useEffect(() => {
    if (aktifDb.evaluasi[id]) {
      setFormData(aktifDb.evaluasi[id]);
    }
  }, [aktifDb.evaluasi, id]);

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

  const handleChange = (key: string, val: string) => {
    setFormData((prev) => ({ ...prev, [key]: val }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    simpanEvaluasiSiswa(id, formData);
    setTersimpan(true);
    setTimeout(() => setTersimpan(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Header Navigasi */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.push(`/guru/siswa/${siswa.id}`)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Kembali
          </button>
          <div>
            <h1 className="text-lg font-bold text-slate-900">Evaluasi Belajar · {siswa.nama}</h1>
            <p className="text-xs text-slate-500">
              Kelas {siswa.kelas} · {PERIODE}
            </p>
          </div>
        </div>

        <Link
          href={`/laporan/${siswa.id}`}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <FileText className="h-3.5 w-3.5" /> Lihat Hasil Laporan
        </Link>
      </div>

      {/* Form 6 Bagian */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {FORM_EVALUASI.map((bagian) => (
          <div
            key={bagian.no}
            className={`rounded-xl border border-slate-200/80 border-l-4 ${bagian.borderColor} bg-white p-5 shadow-2xs`}
          >
            <div className="mb-4 flex items-center gap-2.5">
              <span
                className={`inline-flex rounded-md border px-2 py-0.5 text-xs font-bold ${bagian.badgeColor}`}
              >
                Bagian {bagian.no}
              </span>
              <h2 className="text-base font-bold text-slate-900">{bagian.judul}</h2>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {bagian.fields.map((f) => (
                <div key={f.key} className={f.tipe === 'text' ? 'md:col-span-2' : ''}>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    {f.label}
                  </label>
                  {f.tipe === 'select' ? (
                    <select
                      value={formData[f.key] || ''}
                      onChange={(e) => handleChange(f.key, e.target.value)}
                      className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-800 outline-none focus:border-indigo-500 focus:bg-white"
                    >
                      <option value="">-- Pilih Penilaian --</option>
                      {SKALA.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <textarea
                      rows={2}
                      value={formData[f.key] || ''}
                      onChange={(e) => handleChange(f.key, e.target.value)}
                      placeholder="Tuliskan catatan observasi guru..."
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-800 outline-none focus:border-indigo-500 focus:bg-white"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Catatan Tambahan Wali Kelas */}
        <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-2xs">
          <label className="mb-1.5 block text-xs font-bold text-slate-800">
            Catatan Khusus Wali Kelas untuk Orang Tua
          </label>
          <textarea
            rows={3}
            value={formData.catatan || ''}
            onChange={(e) => handleChange('catatan', e.target.value)}
            placeholder="Pesan penyemangat atau ajakan diskusi untuk orang tua..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-800 outline-none focus:border-indigo-500 focus:bg-white"
          />
        </div>

        {/* Tombol Simpan */}
        <div className="flex items-center gap-3">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            <Save className="h-4 w-4" /> Simpan Evaluasi
          </button>
          {tersimpan && (
            <span className="text-sm font-semibold text-emerald-600">
              Data evaluasi berhasil disimpan!
            </span>
          )}
        </div>
      </form>
    </div>
  );
}