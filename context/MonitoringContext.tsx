'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { MonitoringDB, SEED, User } from '@/data/MonitoringData';

interface MonitoringContextType {
  db: MonitoringDB;
  user: User | null;
  isLoaded: boolean;
  login: (username: string, password?: string) => { ok: boolean; msg?: string; role?: 'guru' | 'ortu' };
  logout: () => void;
  simpanNilaiSiswa: (siswaId: string, bulan: string, nilaiMapel: Record<string, number>) => void;
  simpanEvaluasiSiswa: (siswaId: string, dataEvaluasi: Record<string, string>) => void;
  resetDemo: () => void;
}

const MonitoringContext = createContext<MonitoringContextType | undefined>(undefined);

const DB_KEY = 'monitoring_sd_cipelang_v1';
const USER_KEY = 'monitoring_sd_cipelang_user_v1';

export function MonitoringProvider({ children }: { children: React.ReactNode }) {
  const [db, setDb] = useState<MonitoringDB>(SEED);
  const [user, setUser] = useState<User | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedDb = localStorage.getItem(DB_KEY);
      if (savedDb) {
        const parsed = JSON.parse(savedDb);
        if (parsed?.siswa?.length) setDb(parsed);
      }
      const savedUser = localStorage.getItem(USER_KEY);
      if (savedUser) setUser(JSON.parse(savedUser));
    } catch (e) {
      console.error('Gagal membaca storage:', e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  const simpanKeStorage = (nextDb: MonitoringDB) => {
    setDb(nextDb);
    try {
      localStorage.setItem(DB_KEY, JSON.stringify(nextDb));
    } catch (e) {
      console.error('Gagal menyimpan storage:', e);
    }
  };

  const login = (username: string, password?: string) => {
    const found = db.users.find(
      (u) => u.username.toLowerCase() === username.trim().toLowerCase() && (!password || u.password === password)
    );
    if (!found) {
      return { ok: false, msg: 'Username atau password salah.' };
    }
    setUser(found);
    localStorage.setItem(USER_KEY, JSON.stringify(found));
    return { ok: true, role: found.role };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(USER_KEY);
  };

  const simpanNilaiSiswa = (siswaId: string, bulan: string, nilaiMapel: Record<string, number>) => {
    const nextDb: MonitoringDB = {
      ...db,
      nilai: {
        ...db.nilai,
        [siswaId]: {
          ...(db.nilai[siswaId] || {}),
          [bulan]: nilaiMapel,
        },
      },
    };
    simpanKeStorage(nextDb);
  };

  const simpanEvaluasiSiswa = (siswaId: string, dataEvaluasi: Record<string, string>) => {
    const nextDb: MonitoringDB = {
      ...db,
      evaluasi: {
        ...db.evaluasi,
        [siswaId]: dataEvaluasi,
      },
    };
    simpanKeStorage(nextDb);
  };

  const resetDemo = () => {
    simpanKeStorage(SEED);
  };

  return (
    <MonitoringContext.Provider
      value={{
        db,
        user,
        isLoaded,
        login,
        logout,
        simpanNilaiSiswa,
        simpanEvaluasiSiswa,
        resetDemo,
      }}
    >
      {children}
    </MonitoringContext.Provider>
  );
}

export function useMonitoring() {
  const ctx = useContext(MonitoringContext);
  if (!ctx) throw new Error('useMonitoring harus dipakai di dalam MonitoringProvider');
  return ctx;
}