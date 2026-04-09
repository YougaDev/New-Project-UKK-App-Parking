import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { kendaraanApi } from '@/services/api';
import type { Kendaraan } from '@/types';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

export default function KendaraanManagement() {
  const [items, setItems] = useState<Kendaraan[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Kendaraan | null>(null);
  const [form, setForm] = useState({ no_polisi: '', jenis_kendaraan: '', warna: '', pemilik: '' });

  const refresh = () => { kendaraanApi.getAll().then(setItems); };
  useEffect(() => { refresh(); }, []);

  const openNew = () => { setEditing(null); setForm({ no_polisi: '', jenis_kendaraan: '', warna: '', pemilik: '' }); setOpen(true); };
  const openEdit = (k: Kendaraan) => { setEditing(k); setForm({ no_polisi: k.no_polisi, jenis_kendaraan: k.jenis_kendaraan, warna: k.warna, pemilik: k.pemilik }); setOpen(true); };

  const save = async () => {
    if (editing) await kendaraanApi.update({ ...form, id_kendaraan: editing.id_kendaraan });
    else await kendaraanApi.create(form);
    refresh(); setOpen(false);
  };

  const remove = async (id: number) => { if (confirm('Hapus kendaraan?')) { await kendaraanApi.delete(id); refresh(); } };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div><h1 className="text-2xl font-bold">Data Kendaraan</h1><p className="text-muted-foreground text-sm">Kelola data kendaraan terdaftar</p></div>
          <Button onClick={openNew}><Plus className="h-4 w-4 mr-2" />Tambah Kendaraan</Button>
        </div>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-muted/30">
                    <th className="text-left py-3 px-4">No. Polisi</th>
                    <th className="text-left py-3 px-4">Jenis</th>
                    <th className="text-left py-3 px-4">Warna</th>
                    <th className="text-left py-3 px-4">Pemilik</th>
                    <th className="text-right py-3 px-4">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {items.length === 0 ? (
                    <tr><td colSpan={5} className="text-center py-8 text-muted-foreground">Belum ada data kendaraan</td></tr>
                  ) : items.map(k => (
                    <tr key={k.id_kendaraan} className="border-b last:border-0 hover:bg-muted/20">
                      <td className="py-3 px-4 font-medium">{k.no_polisi}</td>
                      <td className="py-3 px-4 capitalize">{k.jenis_kendaraan}</td>
                      <td className="py-3 px-4">{k.warna}</td>
                      <td className="py-3 px-4">{k.pemilik}</td>
                      <td className="py-3 px-4 text-right space-x-1">
                        <Button size="icon" variant="ghost" onClick={() => openEdit(k)}><Pencil className="h-4 w-4" /></Button>
                        <Button size="icon" variant="ghost" className="text-destructive" onClick={() => remove(k.id_kendaraan)}><Trash2 className="h-4 w-4" /></Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent>
            <DialogHeader><DialogTitle>{editing ? 'Edit Kendaraan' : 'Tambah Kendaraan'}</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div><Label>No. Polisi</Label><Input value={form.no_polisi} onChange={e => setForm({ ...form, no_polisi: e.target.value })} placeholder="B 1234 ABC" /></div>
              <div><Label>Jenis Kendaraan</Label><Input value={form.jenis_kendaraan} onChange={e => setForm({ ...form, jenis_kendaraan: e.target.value })} placeholder="motor / mobil" /></div>
              <div><Label>Warna</Label><Input value={form.warna} onChange={e => setForm({ ...form, warna: e.target.value })} /></div>
              <div><Label>Pemilik</Label><Input value={form.pemilik} onChange={e => setForm({ ...form, pemilik: e.target.value })} /></div>
              <div className="flex gap-2">
                <Button onClick={save} className="flex-1">{editing ? 'Simpan' : 'Tambah'}</Button>
                <Button variant="outline" onClick={() => setOpen(false)}>Batal</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
