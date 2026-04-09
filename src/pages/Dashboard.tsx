import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  userApi,
  transaksiApi,
  areaParkirApi,
  kendaraanApi,
} from '@/services/api';
import type {
  Transaksi,
  AreaParkir,
  User,
  Kendaraan,
} from '@/types';
import {
  Car,
  Users,
  MapPin,
  DollarSign,
  ArrowUpRight,
  ArrowDownLeft,
} from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<Transaksi[]>([]);
  const [areas, setAreas] = useState<AreaParkir[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [kendaraan, setKendaraan] = useState<Kendaraan[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [trx, area, usr, kdr] = await Promise.all([
          transaksiApi.getAll(),
          areaParkirApi.getAll(),
          userApi.getAll(),
          kendaraanApi.getAll(),
        ]);

        // Normalisasi data numerik dari API
        const normalizedTransactions: Transaksi[] = trx.map((t: any) => ({
          ...t,
          biaya_total: Number(t.biaya_total || 0),
          durasi_jam: Number(t.durasi_jam || 0),
        }));

        const normalizedAreas: AreaParkir[] = area.map((a: any) => ({
          ...a,
          kapasitas: Number(a.kapasitas || 0),
          terisi: Number(a.terisi || 0),
        }));

        setTransactions(normalizedTransactions);
        setAreas(normalizedAreas);
        setUsers(usr);
        setKendaraan(kdr);
      } catch (error) {
        console.error('Gagal memuat data dashboard:', error);
      }
    };

    fetchData();
  }, []);

  // ===============================
  // 📊 PERHITUNGAN STATISTIK
  // ===============================

  const totalMasuk = transactions.filter(
    (t) => t.status === 'masuk'
  ).length;

  const totalKeluar = transactions.filter(
    (t) => t.status === 'keluar'
  ).length;

  const totalPendapatan = transactions
    .filter((t) => t.status === 'keluar')
    .reduce((sum, t) => sum + Number(t.biaya_total), 0);

  const totalKapasitas = areas.reduce(
    (sum, a) => sum + Number(a.kapasitas),
    0
  );

  const totalTerisi = areas.reduce(
    (sum, a) => sum + Number(a.terisi),
    0
  );

  // ===============================
  // 💰 FORMAT RUPIAH
  // ===============================
  const formatRupiah = (value: number) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(value);

  // ===============================
  // 📊 DATA STATISTIK
  // ===============================
  const stats = [
    {
      label: 'Kendaraan Masuk',
      value: totalMasuk,
      icon: ArrowDownLeft,
      color: 'text-info',
    },
    {
      label: 'Kendaraan Keluar',
      value: totalKeluar,
      icon: ArrowUpRight,
      color: 'text-success',
    },
    {
      label: 'Total Pendapatan',
      value: formatRupiah(totalPendapatan),
      icon: DollarSign,
      color: 'text-warning',
    },
    ...(user?.role === 'admin'
      ? [
          {
            label: 'Total User',
            value: users.length,
            icon: Users,
            color: 'text-primary',
          },
          {
            label: 'Total Kendaraan',
            value: kendaraan.length,
            icon: Car,
            color: 'text-accent',
          },
          {
            label: 'Slot Parkir',
            value: `${totalTerisi}/${totalKapasitas}`,
            icon: MapPin,
            color: 'text-destructive',
          },
        ]
      : [
          {
            label: 'Slot Parkir',
            value: `${totalTerisi}/${totalKapasitas}`,
            icon: MapPin,
            color: 'text-primary',
          },
        ]),
  ];

  // ===============================
  // 🎨 RENDER UI
  // ===============================
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Selamat datang, {user?.nama_lengkap}
          </p>
        </div>

        {/* Statistik */}
        <div className="dashboard-grid">
          {stats.map((s) => (
            <Card
              key={s.label}
              className="border-0 shadow-sm hover:shadow-md transition-shadow"
            >
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {s.label}
                </CardTitle>
                <s.icon className={`h-5 w-5 ${s.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{s.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Transaksi Terakhir */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Transaksi Terakhir</CardTitle>
          </CardHeader>
          <CardContent>
            {transactions.length === 0 ? (
              <p className="text-muted-foreground text-sm text-center py-8">
                Belum ada transaksi
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b text-muted-foreground">
                      <th className="text-left py-2 px-2">No. Polisi</th>
                      <th className="text-left py-2 px-2">Waktu Masuk</th>
                      <th className="text-left py-2 px-2">Status</th>
                      <th className="text-right py-2 px-2">Biaya</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions
                      .slice(-5)
                      .reverse()
                      .map((t) => {
                        const k = kendaraan.find(
                          (kd) => kd.id_kendaraan === t.id_kendaraan
                        );

                        return (
                          <tr
                            key={t.id_parkir}
                            className="border-b last:border-0"
                          >
                            <td className="py-2 px-2 font-medium">
                              {k?.no_polisi || '-'}
                            </td>
                            <td className="py-2 px-2">
                              {new Date(
                                t.waktu_masuk
                              ).toLocaleString('id-ID')}
                            </td>
                            <td className="py-2 px-2">
                              <span
                                className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                                  t.status === 'masuk'
                                    ? 'bg-info/10 text-info'
                                    : 'bg-success/10 text-success'
                                }`}
                              >
                                {t.status === 'masuk'
                                  ? 'Parkir'
                                  : 'Selesai'}
                              </span>
                            </td>
                            <td className="py-2 px-2 text-right">
                              {t.status === 'keluar'
                                ? formatRupiah(
                                    Number(t.biaya_total)
                                  )
                                : '-'}
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}