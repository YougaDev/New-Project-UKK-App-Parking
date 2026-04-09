import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { areaParkirApi } from '@/services/api';
import type { AreaParkir } from '@/types';
import { Plus, Pencil, Trash2, MapPin } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';

export default function AreaParkirManagement() {
  const [items, setItems] = useState<AreaParkir[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<AreaParkir | null>(null);
  const [form, setForm] = useState({ nama_area: '', kapasitas: 0, terisi: 0 });

  const refresh = () => { areaParkirApi.getAll().then(setItems); };
  useEffect(() => { refresh(); }, []);

  const openNew = () => { setEditing(null); setForm({ nama_area: '', kapasitas: 0, terisi: 0 }); setOpen(true); };
  const openEdit = (a: AreaParkir) => { setEditing(a); setForm({ nama_area: a.nama_area, kapasitas: a.kapasitas, terisi: a.terisi }); setOpen(true); };

  const save = async () => {
    if (editing) await areaParkirApi.update({ ...form, id_area: editing.id_area });
    else await areaParkirApi.create(form);
    refresh(); setOpen(false);
  };

  const remove = async (id: number) => { if (confirm('Hapus area?')) { await areaParkirApi.delete(id); refresh(); } };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div><h1 className="text-2xl font-bold">Area Parkir</h1><p className="text-muted-foreground text-sm">Kelola area dan kapasitas parkir</p></div>
          <Button onClick={openNew}><Plus className="h-4 w-4 mr-2" />Tambah Area</Button>
        </div>
        <div className="dashboard-grid">
          {items.map(a => {
            const pct = a.kapasitas > 0 ? (a.terisi / a.kapasitas) * 100 : 0;
            return (
              <Card key={a.id_area} className="border-0 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-primary" />
                      <h3 className="font-semibold">{a.nama_area}</h3>
                    </div>
                    <div className="flex gap-1">
                      <Button size="icon" variant="ghost" onClick={() => openEdit(a)}><Pencil className="h-4 w-4" /></Button>
                      <Button size="icon" variant="ghost" className="text-destructive" onClick={() => remove(a.id_area)}><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Terisi</span>
                      <span className="font-medium">{a.terisi} / {a.kapasitas}</span>
                    </div>
                    <Progress value={pct} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent>
            <DialogHeader><DialogTitle>{editing ? 'Edit Area' : 'Tambah Area'}</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div><Label>Nama Area</Label><Input value={form.nama_area} onChange={e => setForm({ ...form, nama_area: e.target.value })} /></div>
              <div><Label>Kapasitas</Label><Input type="number" value={form.kapasitas} onChange={e => setForm({ ...form, kapasitas: Number(e.target.value) })} /></div>
              <div><Label>Terisi</Label><Input type="number" value={form.terisi} onChange={e => setForm({ ...form, terisi: Number(e.target.value) })} /></div>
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
