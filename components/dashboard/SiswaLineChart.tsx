'use client';

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import {
  BULAN,
  BULAN_LABEL,
  MAPEL,
  MonitoringDB,
  WARNA_MAPEL,
  rataBulan,
} from '@/data/MonitoringData';

export function SiswaLineChart({ db, siswaId }: { db: MonitoringDB; siswaId: string }) {
  const data = BULAN.map((b) => {
    const row: Record<string, string | number | null> = {
      bulan: BULAN_LABEL[b],
    };
    MAPEL.forEach((m) => {
      const val = db.nilai[siswaId]?.[b]?.[m];
      row[m] = typeof val === 'number' ? val : null;
    });
    const rata = rataBulan(db, siswaId, b);
    row['Rata-rata'] = rata !== null ? Number(rata.toFixed(1)) : null;
    return row;
  });

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 16, left: -16, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
          <XAxis
            dataKey="bulan"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: '#64748B' }}
          />
          <YAxis
            domain={[40, 100]}
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: '#64748B' }}
          />
          <Tooltip
            contentStyle={{
              borderRadius: '10px',
              border: '1px solid #E2E8F0',
              fontSize: '12px',
            }}
          />
          <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
          {MAPEL.map((m) => (
            <Line
              key={m}
              type="monotone"
              dataKey={m}
              stroke={WARNA_MAPEL[m]}
              strokeWidth={2}
              dot={{ r: 3 }}
              connectNulls
            />
          ))}
          <Line
            type="monotone"
            dataKey="Rata-rata"
            stroke="#0F172A"
            strokeWidth={3}
            strokeDasharray="5 4"
            dot={{ r: 4 }}
            connectNulls
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}