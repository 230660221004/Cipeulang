export const MAPEL = ['Matematika', 'Bahasa Indonesia', 'IPAS', 'PKn'] as const;
export const WARNA_MAPEL: Record<string, string> = {
  Matematika: '#4F46E5',
  'Bahasa Indonesia': '#10B981',
  IPAS: '#F59E0B',
  PKn: '#EC4899',
};

export const BULAN = ['2026-08', '2026-09', '2026-10', '2026-11'] as const;
export const BULAN_LABEL: Record<string, string> = {
  '2026-08': 'Agu',
  '2026-09': 'Sep',
  '2026-10': 'Okt',
  '2026-11': 'Nov',
};
export const BULAN_PENUH: Record<string, string> = {
  '2026-08': 'Agustus 2026',
  '2026-09': 'September 2026',
  '2026-10': 'Oktober 2026',
  '2026-11': 'November 2026',
};

export const SKALA = ['Sangat Baik', 'Baik', 'Cukup', 'Perlu Bimbingan'];
export const PERIODE = 'Pertengahan Semester Ganjil 2026/2027';

export interface User {
  username: string;
  password?: string;
  role: 'guru' | 'ortu';
  nama: string;
  info?: string;
  siswaId?: string;
}

export interface Siswa {
  id: string;
  nama: string;
  kelas: string;
}

export interface MonitoringDB {
  users: User[];
  siswa: Siswa[];
  nilai: Record<string, Record<string, Record<string, number>>>;
  evaluasi: Record<string, Record<string, string>>;
}

export const FORM_EVALUASI = [
  {
    no: 1,
    judul: 'Hasil Belajar Akademik',
    badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
    borderColor: 'border-l-blue-600',
    fields: [
      { key: 'dikuasai', label: 'Materi yang sudah dikuasai dengan sangat baik', tipe: 'text' },
      { key: 'kesulitan', label: 'Materi yang masih kesulitan dan perlu latihan', tipe: 'text' },
      { key: 'perkembangan', label: 'Perkembangan dibandingkan awal masuk kelas', tipe: 'text' },
    ],
  },
  {
    no: 2,
    judul: 'Kemampuan Dasar',
    badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    borderColor: 'border-l-emerald-600',
    fields: [
      { key: 'membaca', label: 'Membaca lancar dan pemahaman bacaan', tipe: 'select' },
      { key: 'berhitung', label: 'Berhitung dan logika sederhana', tipe: 'select' },
      { key: 'menulis', label: 'Menulis rapi dan benar', tipe: 'select' },
      { key: 'keberanian', label: 'Keberanian bertanya dan menyampaikan pendapat', tipe: 'select' },
    ],
  },
  {
    no: 3,
    judul: 'Sikap dan Karakter',
    badgeColor: 'bg-amber-50 text-amber-700 border-amber-200',
    borderColor: 'border-l-amber-500',
    fields: [
      { key: 'disiplin', label: 'Kedisiplinan: datang tepat waktu, piket, mengumpulkan tugas', tipe: 'select' },
      { key: 'kerajinan', label: 'Kerajinan dan keaktifan saat pelajaran', tipe: 'select' },
      { key: 'sikap', label: 'Sikap: sopan santun, jujur, tanggung jawab', tipe: 'select' },
      { key: 'pergaulan', label: 'Pergaulan: berteman, kerja sama, menghargai teman', tipe: 'select' },
    ],
  },
  {
    no: 4,
    judul: 'Potensi dan Kelebihan Khusus',
    badgeColor: 'bg-purple-50 text-purple-700 border-purple-200',
    borderColor: 'border-l-purple-600',
    fields: [
      { key: 'disukai', label: 'Hal yang paling disukai anak saat belajar', tipe: 'text' },
      { key: 'bakat', label: 'Bakat yang terlihat (seni, olahraga, bercerita, dll)', tipe: 'text' },
      { key: 'usaha', label: 'Usaha dan semangat yang sudah ditunjukkan', tipe: 'text' },
    ],
  },
  {
    no: 5,
    judul: 'Saran Dukungan di Rumah',
    badgeColor: 'bg-rose-50 text-rose-700 border-rose-200',
    borderColor: 'border-l-rose-600',
    fields: [
      { key: 'didampingi', label: 'Hal yang perlu didampingi orang tua secara rutin', tipe: 'text' },
      { key: 'kebiasaan', label: 'Kebiasaan baik yang perlu dibangun bersama', tipe: 'text' },
      { key: 'dihindari', label: 'Hal yang sebaiknya dibantu dan dihindari', tipe: 'text' },
    ],
  },
  {
    no: 6,
    judul: 'Rencana Bantuan Selanjutnya',
    badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    borderColor: 'border-l-indigo-600',
    fields: [
      { key: 'langkahGuru', label: 'Langkah yang akan dilakukan guru di sekolah', tipe: 'text' },
      { key: 'target', label: 'Target pencapaian sampai akhir semester', tipe: 'text' },
    ],
  },
];

const PROFIL: Record<string, { base: number[]; delta: number[] }> = {
  s1: { base: [78, 82, 80, 85], delta: [0, 2, 4, 6] },
  s2: { base: [88, 90, 86, 92], delta: [0, 1, 1, 2] },
  s3: { base: [84, 80, 82, 86], delta: [0, -3, -8, -12] },
  s4: { base: [70, 74, 72, 78], delta: [0, 3, 5, 6] },
  s5: { base: [80, 78, 85, 82], delta: [0, -1, 1, 0] },
  s6: { base: [90, 88, 91, 94], delta: [0, 2, 1, 3] },
};

function buatNilai() {
  const out: Record<string, Record<string, Record<string, number>>> = {};
  Object.keys(PROFIL).forEach((id) => {
    out[id] = {};
    BULAN.forEach((b, i) => {
      out[id][b] = {};
      MAPEL.forEach((m, j) => {
        const v = PROFIL[id].base[j] + PROFIL[id].delta[i] + ((i + j) % 2 === 0 ? 1 : -1);
        out[id][b][m] = Math.max(40, Math.min(100, v));
      });
    });
  });
  return out;
}

export const SEED: MonitoringDB = {
  users: [
    { username: 'guru', password: 'guru123', role: 'guru', nama: 'Bu Siti Aminah', info: 'Wali Kelas 4' },
    { username: 'ortu1', password: 'ortu123', role: 'ortu', nama: 'Orang tua Ahmad Fauzi', siswaId: 's1' },
    { username: 'ortu3', password: 'ortu123', role: 'ortu', nama: 'Orang tua Rafi Maulana', siswaId: 's3' },
  ],
  siswa: [
    { id: 's1', nama: 'Ahmad Fauzi', kelas: '4' },
    { id: 's2', nama: 'Nadia Putri', kelas: '4' },
    { id: 's3', nama: 'Rafi Maulana', kelas: '4' },
    { id: 's4', nama: 'Salsabila Nur', kelas: '4' },
    { id: 's5', nama: 'Dimas Pratama', kelas: '4' },
    { id: 's6', nama: 'Aulia Rahma', kelas: '4' },
  ],
  nilai: buatNilai(),
  evaluasi: {
    s1: {
      dikuasai: 'Perkalian dan pembagian, membaca teks narasi',
      kesulitan: 'Soal cerita matematika dan pecahan',
      perkembangan: 'Nilai naik bertahap sejak awal masuk kelas',
      membaca: 'Baik',
      berhitung: 'Cukup',
      menulis: 'Baik',
      keberanian: 'Cukup',
      disiplin: 'Baik',
      kerajinan: 'Baik',
      sikap: 'Sangat Baik',
      pergaulan: 'Baik',
      disukai: 'Pelajaran IPAS dan kegiatan kelompok',
      bakat: 'Menggambar',
      usaha: 'Mau bertanya kalau belum paham',
      didampingi: 'Latihan soal cerita 15 menit setiap malam',
      kebiasaan: 'Membaca buku cerita sebelum tidur',
      dihindari: 'Bermain gawai terlalu lama saat malam',
      langkahGuru: 'Latihan soal cerita tambahan di sekolah',
      target: 'Nilai matematika mencapai 85',
      catatan: 'Ahmad semakin percaya diri. Terus didukung ya, Bu/Pak.',
    },
    s3: {
      dikuasai: 'Bahasa Indonesia dan PKn',
      kesulitan: 'Matematika dan IPAS, nilai menurun dua bulan terakhir',
      perkembangan: 'Nilai menurun dibanding awal masuk kelas',
      membaca: 'Baik',
      berhitung: 'Perlu Bimbingan',
      menulis: 'Cukup',
      keberanian: 'Cukup',
      disiplin: 'Cukup',
      kerajinan: 'Cukup',
      sikap: 'Baik',
      pergaulan: 'Baik',
      disukai: 'Olahraga',
      bakat: 'Sepak bola',
      usaha: 'Semangat di kegiatan olahraga',
      didampingi: 'Mengulang materi matematika setiap hari',
      kebiasaan: 'Jadwal belajar tetap setiap malam',
      dihindari: 'Tidur larut malam',
      langkahGuru: 'Bimbingan belajar singkat setelah jam sekolah',
      target: 'Nilai kembali stabil di atas 75',
      catatan: 'Mohon orang tua berkomunikasi dengan wali kelas.',
    },
  },
};

/* ---------- Utilitas Perhitungan ---------- */
export const mean = (arr: number[]) =>
  arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : null;

export const fmtAngka = (n: number | null | undefined) =>
  n === null || n === undefined ? '–' : n.toFixed(1).replace('.', ',');

export function rataBulan(db: MonitoringDB, siswaId: string, bulan: string) {
  const obj = db.nilai[siswaId]?.[bulan] || {};
  const vals = Object.values(obj).filter((v): v is number => typeof v === 'number');
  return mean(vals);
}

export function seriesRata(db: MonitoringDB, siswaId: string) {
  return BULAN.map((b) => rataBulan(db, siswaId, b));
}

export function bulanTerakhir(db: MonitoringDB) {
  const ada = BULAN.filter((b) => db.siswa.some((s) => rataBulan(db, s.id, b) !== null));
  return ada.length ? ada[ada.length - 1] : BULAN[0];
}

export function hitungTren(db: MonitoringDB, siswaId: string) {
  const s = seriesRata(db, siswaId).filter((v): v is number => v !== null);
  if (s.length < 2) return { label: 'Belum cukup data', status: 'neutral' as const, selisih: 0 };
  const d = s[s.length - 1] - s[s.length - 2];
  if (d <= -3) return { label: 'Menurun', status: 'bad' as const, selisih: d };
  if (d < 0) return { label: 'Sedikit turun', status: 'warn' as const, selisih: d };
  if (d >= 3) return { label: 'Naik', status: 'good' as const, selisih: d };
  return { label: 'Stabil', status: 'neutral' as const, selisih: d };
}

export const selisihTeks = (d: number) => (d > 0 ? '+' : '') + d.toFixed(1).replace('.', ',');