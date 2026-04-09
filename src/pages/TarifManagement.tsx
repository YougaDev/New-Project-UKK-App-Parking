import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { tarifApi } from '@/services/api';
import type { Tarif } from '@/types';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function TarifManagement() {
  const [items, setItems] = useState<Tarif[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Tarif | null>(null);
  const [form, setForm] = useState({ jenis_kendaraan: 'motor' as Tarif['jenis_kendaraan'], tarif_per_jam: 0 });

  const refresh = () => { tarifApi.getAll().then(setItems); };
  useEffect(() => { refresh(); }, []);

  const openNew = () => { setEditing(null); setForm({ jenis_kendaraan: 'motor', tarif_per_jam: 0 }); setOpen(true); };
  const openEdit = (t: Tarif) => { setEditing(t); setForm({ jenis_kendaraan: t.jenis_kendaraan, tarif_per_jam: t.tarif_per_jam }); setOpen(true); };

  const save = async () => {
    if (editing) await tarifApi.update({ ...form, id_tarif: editing.id_tarif });
    else await tarifApi.create(form);
    refresh(); setOpen(false);
  };

  const remove = async (id: number) => { if (confirm('Hapus tarif?')) { await tarifApi.delete(id); refresh(); } };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div><h1 className="text-2xl font-bold">Tarif Parkir</h1><p className="text-muted-foreground text-sm">Kelola tarif per jenis kendaraan</p></div>
          <Button onClick={openNew}><Plus className="h-4 w-4 mr-2" />Tambah Tarif</Button>
        </div>
        <div className="dashboard-grid">
          {items.map(t => (
            <Card key={t.id_tarif} className="border-0 shadow-sm">
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-muted-foreground capitalize">{t.jenis_kendaraan}</p>
                    <p className="text-2xl font-bold mt-1">Rp {Number(t.tarif_per_jam).toLocaleString('id-ID')}</p>
                    <p className="text-xs text-muted-foreground">per jam</p>
                  </div>
                  <div className="flex gap-1">
                    <Button size="icon" variant="ghost" onClick={() => openEdit(t)}><Pencil className="h-4 w-4" /></Button>
                    <Button size="icon" variant="ghost" className="text-destructive" onClick={() => remove(t.id_tarif)}><Trash2 className="h-4 w-4" /></Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent>
            <DialogHeader><DialogTitle>{editing ? 'Edit Tarif' : 'Tambah Tarif'}</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Jenis Kendaraan</Label>
                <Select value={form.jenis_kendaraan} onValueChange={v => setForm({ ...form, jenis_kendaraan: v as Tarif['jenis_kendaraan'] })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="motor">Motor</SelectItem>
                    <SelectItem value="mobil">Mobil</SelectItem>
                    <SelectItem value="lainnya">Lainnya</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div><Label>Tarif per Jam (Rp)</Label><Input type="number" value={form.tarif_per_jam} onChange={e => setForm({ ...form, tarif_per_jam: Number(e.target.value) })} /></div>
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
