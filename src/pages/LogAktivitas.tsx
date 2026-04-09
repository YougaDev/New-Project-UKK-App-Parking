import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent } from '@/components/ui/card';
import { logApi } from '@/services/api';
import type { LogAktivitas } from '@/types';

export default function LogAktivitas() {
  const [logs, setLogs] = useState<any[]>([]);

  useEffect(() => {
    logApi.getAll().then((data: any[]) => setLogs(data));
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Log Aktivitas</h1>
          <p className="text-muted-foreground text-sm">Riwayat aktivitas pengguna sistem</p>
        </div>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-muted/30">
                    <th className="text-left py-3 px-4">Waktu</th>
                    <th className="text-left py-3 px-4">User</th>
                    <th className="text-left py-3 px-4">Aktivitas</th>
                  </tr>
                </thead>
                <tbody>
                  {logs.length === 0 ? (
                    <tr><td colSpan={3} className="text-center py-8 text-muted-foreground">Belum ada log</td></tr>
                  ) : logs.slice(0, 50).map((l: any) => (
                    <tr key={l.id_log} className="border-b last:border-0 hover:bg-muted/20">
                      <td className="py-3 px-4 text-muted-foreground">{new Date(l.waktu).toLocaleString('id-ID')}</td>
                      <td className="py-3 px-4 font-medium">{l.nama_lengkap || '-'}</td>
                      <td className="py-3 px-4">{l.aktivitas}</td>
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
