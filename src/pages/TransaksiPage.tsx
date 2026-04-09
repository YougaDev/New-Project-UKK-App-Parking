import { useState, useEffect, useRef } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useAuth } from '@/contexts/AuthContext';
import {
  transaksiApi,
  areaParkirApi,
  masukParkir,
  keluarParkir,
} from '@/services/api';
import type { Transaksi, AreaParkir } from '@/types';
import { ArrowDownLeft, ArrowUpRight, Printer } from 'lucide-react';
import { useReactToPrint } from 'react-to-print';

export default function TransaksiPage() {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<Transaksi[]>([]);
  const [areas, setAreas] = useState<AreaParkir[]>([]);
  const [noPolisi, setNoPolisi] = useState('');
  const [jenisKendaraan, setJenisKendaraan] = useState('motor');
  const [warna, setWarna] = useState('');
  const [pemilik, setPemilik] = useState('');
  const [idArea, setIdArea] = useState('');
  const [struk, setStruk] = useState<any>(null);

  // Referensi area cetak
  const strukRef = useRef<HTMLDivElement>(null);

  // Ambil data transaksi dan area parkir
  const refresh = async () => {
    try {
      const trx = await transaksiApi.getAll();
      const area = await areaParkirApi.getAll();
      setTransactions(trx);
      setAreas(area);
    } catch (error) {
      console.error('Gagal memuat data:', error);
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  // Kendaraan Masuk
  const handleMasuk = async () => {
    if (!noPolisi || !idArea || !user) return;

    await masukParkir(
      noPolisi,
      jenisKendaraan,
      warna,
      pemilik,
      Number(idArea),
      user.id_user
    );

    setNoPolisi('');
    setWarna('');
    setPemilik('');
    refresh();
  };

  // Kendaraan Keluar
  const handleKeluar = async (idParkir: number) => {
    if (!user) return;

    const result = await keluarParkir(idParkir, user.id_user);

    if (result?.sukses) {
      const updatedTrx = await transaksiApi.getAll();
      const trx = updatedTrx.find(
        (t: any) => t.id_parkir === idParkir
      );

      if (trx) {
        setStruk(trx);
      }

      setTransactions(updatedTrx);
      const updatedAreas = await areaParkirApi.getAll();
      setAreas(updatedAreas);
    } else {
      refresh();
    }
  };

  // Fungsi Cetak Struk
  const cetakStruk = useReactToPrint({
    contentRef: strukRef,
    documentTitle: `Struk_Parkir_${struk?.no_polisi || ''}`,
    onAfterPrint: () => setStruk(null),
  });

  const masukList = transactions.filter(
    (t) => t.status === 'masuk'
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Transaksi Parkir</h1>

        {/* FORM KENDARAAN MASUK */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <ArrowDownLeft className="h-5 w-5 text-info" />
              Kendaraan Masuk
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <Label>No. Polisi</Label>
                <Input
                  value={noPolisi}
                  onChange={(e) =>
                    setNoPolisi(e.target.value.toUpperCase())
                  }
                  placeholder="B 1234 ABC"
                />
              </div>

              <div>
                <Label>Jenis Kendaraan</Label>
                <Select
                  value={jenisKendaraan}
                  onValueChange={setJenisKendaraan}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="motor">Motor</SelectItem>
                    <SelectItem value="mobil">Mobil</SelectItem>
                    <SelectItem value="lainnya">Lainnya</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Warna</Label>
                <Input
                  value={warna}
                  onChange={(e) => setWarna(e.target.value)}
                  placeholder="Hitam"
                />
              </div>

              <div>
                <Label>Pemilik</Label>
                <Input
                  value={pemilik}
                  onChange={(e) => setPemilik(e.target.value)}
                  placeholder="Nama pemilik"
                />
              </div>

              <div>
                <Label>Area Parkir</Label>
                <Select value={idArea} onValueChange={setIdArea}>
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih area" />
                  </SelectTrigger>
                  <SelectContent>
                    {areas.map((a) => (
                      <SelectItem
                        key={a.id_area}
                        value={String(a.id_area)}
                      >
                        {a.nama_area} ({a.terisi}/{a.kapasitas})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-end">
                <Button onClick={handleMasuk} className="w-full">
                  <ArrowDownLeft className="h-4 w-4 mr-2" />
                  Catat Masuk
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* TABEL KENDARAAN PARKIR */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <ArrowUpRight className="h-5 w-5 text-success" />
              Kendaraan Sedang Parkir ({masukList.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-muted/30">
                    <th className="text-left py-3 px-4">No. Polisi</th>
                    <th className="text-left py-3 px-4">Waktu Masuk</th>
                    <th className="text-left py-3 px-4">Area</th>
                    <th className="text-right py-3 px-4">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {masukList.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="text-center py-8">
                        Tidak ada kendaraan parkir
                      </td>
                    </tr>
                  ) : (
                    masukList.map((t: any) => (
                      <tr key={t.id_parkir} className="border-b">
                        <td className="py-3 px-4 font-medium">
                          {t.no_polisi}
                        </td>
                        <td className="py-3 px-4">
                          {new Date(t.waktu_masuk).toLocaleString('id-ID')}
                        </td>
                        <td className="py-3 px-4">
                          {t.nama_area}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleKeluar(t.id_parkir)}
                          >
                            <ArrowUpRight className="h-4 w-4 mr-1" />
                            Keluar
                          </Button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* MODAL STRUK */}
        {struk && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 no-print">
            <Card className="w-full max-w-sm shadow-xl">
              <CardContent className="p-6">
                {/* AREA CETAK */}
                <div ref={strukRef} className="print-area text-sm">
                  <div className="text-center mb-2">
                    <h2 className="text-lg font-bold">STRUK PARKIR</h2>
                    <p>Parkir - Sistem Manajemen Parkir</p>
                    <div className="border-t border-dashed my-2"></div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span>No. Polisi</span>
                      <span>{struk.no_polisi}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Jenis</span>
                      <span className="capitalize">
                        {struk.jenis_kendaraan}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Area</span>
                      <span>{struk.nama_area}</span>
                    </div>

                    <div className="border-t border-dashed my-2"></div>

                    <div className="flex justify-between">
                      <span>Masuk</span>
                      <span>
                        {new Date(struk.waktu_masuk).toLocaleString('id-ID')}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Keluar</span>
                      <span>
                        {new Date(struk.waktu_keluar).toLocaleString('id-ID')}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Durasi</span>
                      <span>{struk.durasi_jam} jam</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tarif/Jam</span>
                      <span>
                        Rp{' '}
                        {Number(
                          struk.tarif_per_jam || 0
                        ).toLocaleString('id-ID')}
                      </span>
                    </div>

                    <div className="border-t border-dashed my-2"></div>

                    <div className="flex justify-between font-bold text-base">
                      <span>Total</span>
                      <span>
                        Rp{' '}
                        {Number(
                          struk.biaya_total || 0
                        ).toLocaleString('id-ID')}
                      </span>
                    </div>
                  </div>

                  <div className="text-center mt-3 text-xs">
                    Terima kasih atas kunjungan Anda
                  </div>
                </div>

                {/* TOMBOL */}
                <div className="mt-4 flex gap-2">
                  <Button
                    onClick={() => cetakStruk?.()}
                    className="flex-1"
                  >
                    <Printer className="h-4 w-4 mr-2" />
                    Cetak
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setStruk(null)}
                  >
                    Tutup
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}