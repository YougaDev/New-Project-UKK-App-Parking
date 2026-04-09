import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { userApi } from '@/services/api';
import type { User, Role } from '@/types';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function UserManagement() {
  const [users, setUsers] = useState<User[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<User | null>(null);
  const [form, setForm] = useState({ nama_lengkap: '', username: '', password: '', role: 'petugas' as Role, status_aktif: 1 });

  const refresh = () => { userApi.getAll().then(setUsers); };
  useEffect(() => { refresh(); }, []);

  const openNew = () => {
    setEditing(null);
    setForm({ nama_lengkap: '', username: '', password: '', role: 'petugas', status_aktif: 1 });
    setOpen(true);
  };

  const openEdit = (u: User) => {
    setEditing(u);
    setForm({ nama_lengkap: u.nama_lengkap, username: u.username, password: '', role: u.role, status_aktif: u.status_aktif });
    setOpen(true);
  };

  const save = async () => {
    if (editing) {
      const data: any = { ...form, id_user: editing.id_user };
      if (!form.password) delete data.password;
      await userApi.update(data);
    } else {
      await userApi.create(form as Omit<User, 'id_user'>);
    }
    refresh();
    setOpen(false);
  };

  const remove = async (id: number) => {
    if (confirm('Hapus user ini?')) {
      await userApi.delete(id);
      refresh();
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Kelola User</h1>
            <p className="text-muted-foreground text-sm">Manajemen akun pengguna sistem</p>
          </div>
          <Button onClick={openNew}><Plus className="h-4 w-4 mr-2" />Tambah User</Button>
        </div>

        <Card className="border-0 shadow-sm">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-muted/30">
                    <th className="text-left py-3 px-4">Nama</th>
                    <th className="text-left py-3 px-4">Username</th>
                    <th className="text-left py-3 px-4">Role</th>
                    <th className="text-left py-3 px-4">Status</th>
                    <th className="text-right py-3 px-4">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id_user} className="border-b last:border-0 hover:bg-muted/20">
                      <td className="py-3 px-4 font-medium">{u.nama_lengkap}</td>
                      <td className="py-3 px-4">{u.username}</td>
                      <td className="py-3 px-4 capitalize">{u.role}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${u.status_aktif ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'}`}>
                          {u.status_aktif ? 'Aktif' : 'Nonaktif'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right space-x-1">
                        <Button size="icon" variant="ghost" onClick={() => openEdit(u)}><Pencil className="h-4 w-4" /></Button>
                        <Button size="icon" variant="ghost" onClick={() => remove(u.id_user)} className="text-destructive"><Trash2 className="h-4 w-4" /></Button>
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
            <DialogHeader>
              <DialogTitle>{editing ? 'Edit User' : 'Tambah User'}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div><Label>Nama Lengkap</Label><Input value={form.nama_lengkap} onChange={e => setForm({ ...form, nama_lengkap: e.target.value })} /></div>
              <div><Label>Username</Label><Input value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} /></div>
              <div><Label>Password {editing ? '(kosongkan jika tidak diubah)' : ''}</Label><Input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} /></div>
              <div>
                <Label>Role</Label>
                <Select value={form.role} onValueChange={v => setForm({ ...form, role: v as Role })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="petugas">Petugas</SelectItem>
                    <SelectItem value="owner">Owner</SelectItem>
                  </SelectContent>
                </Select>
              </div>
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
