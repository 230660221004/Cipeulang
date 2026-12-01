import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { MonitoringProvider } from '@/context/MonitoringContext';
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Monitoring Belajar Siswa - SD Cipelang',
  description: 'Sistem pemantauan perkembangan hasil belajar siswa SD Cipelang',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={`${jakarta.className} bg-[#F8FAFC] text-slate-900 antialiased`}>
        <MonitoringProvider>{children}</MonitoringProvider>
      </body>
    </html>
  );
}