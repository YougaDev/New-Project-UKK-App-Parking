import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { laporanApi } from '@/services/api';
import { FileText } from 'lucide-react';

export default function LaporanPage() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [data, setData] = useState<any[]>([]);
  const [totalPendapatan, setTotalPendapatan] = useState(0);

  useEffect(() => {
    const dari = from || new Date().toISOString().slice(0, 7) + '-01';
    const sampai = to || new Date().toISOString().slice(0, 10);
    laporanApi.get(dari, sampai).then(res => {
      setData(res.data || []);
      setTotalPendapatan(Number(res.total_pendapatan) || 0);
    });
  }, [from, to]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Laporan Transaksi</h1>
          <p className="text-muted-foreground text-sm">Lihat laporan berdasarkan periode tanggal</p>
        </div>

        <Card className="border-0 shadow-sm">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><Label>Dari Tanggal</Label><Input type="date" value={from} onChange={e => setFrom(e.target.value)} /></div>
              <div><Label>Sampai Tanggal</Label><Input type="date" value={to} onChange={e => setTo(e.target.value)} /></div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="border-0 shadow-sm">
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground">Total Kendaraan</p>
              <p className="text-3xl font-bold mt-1">{data.length}</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground">Total Pendapatan</p>
              <p className="text-3xl font-bold mt-1">Rp {totalPendapatan.toLocaleString('id-ID')}</p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-0 shadow-sm">
          <CardHeader><CardTitle className="text-lg flex items-center gap-2"><FileText className="h-5 w-5 text-primary" /> Detail Transaksi</CardTitle></CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-muted/30">
                    <th className="text-left py-3 px-4">No. Polisi</th>
                    <th className="text-left py-3 px-4">Masuk</th>
                    <th className="text-left py-3 px-4">Keluar</th>
                    <th className="text-left py-3 px-4">Durasi</th>
                    <th className="text-left py-3 px-4">Status</th>
                    <th className="text-right py-3 px-4">Biaya</th>
                  </tr>
                </thead>
                <tbody>
                  {data.length === 0 ? (
                    <tr><td colSpan={6} className="text-center py-8 text-muted-foreground">Tidak ada data</td></tr>
                  ) : data.map((t: any) => (
                    <tr key={t.id_parkir} className="border-b last:border-0 hover:bg-muted/20">
                      <td className="py-3 px-4 font-medium">{t.no_polisi || '-'}</td>
                      <td className="py-3 px-4">{new Date(t.waktu_masuk).toLocaleString('id-ID')}</td>
                      <td className="py-3 px-4">{t.waktu_keluar ? new Date(t.waktu_keluar).toLocaleString('id-ID') : '-'}</td>
                      <td className="py-3 px-4">{t.durasi_jam ? `${t.durasi_jam} jam` : '-'}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${t.status === 'masuk' ? 'bg-info/10 text-info' : 'bg-success/10 text-success'}`}>
                          {t.status === 'masuk' ? 'Parkir' : 'Selesai'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">{Number(t.biaya_total) > 0 ? `Rp ${Number(t.biaya_total).toLocaleString('id-ID')}` : '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
