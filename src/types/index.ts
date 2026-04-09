export type Role = 'admin' | 'petugas' | 'owner';

export interface User {
  id_user: number;
  nama_lengkap: string;
  username: string;
  password: string;
  role: Role;
  status_aktif: number;
}

export interface Kendaraan {
  id_kendaraan: number;
  no_polisi: string;
  jenis_kendaraan: string;
  warna: string;
  pemilik: string;
}

export interface Tarif {
  id_tarif: number;
  jenis_kendaraan: 'motor' | 'mobil' | 'lainnya';
  tarif_per_jam: number;
}

export interface AreaParkir {
  id_area: number;
  nama_area: string;
  kapasitas: number;
  terisi: number;
}

export interface Transaksi {
  id_parkir: number;
  id_kendaraan: number;
  waktu_masuk: string;
  waktu_keluar: string | null;
  id_tarif: number;
  durasi_jam: number;
  biaya_total: number;
  status: 'masuk' | 'keluar';
  id_user: number;
  id_area: number;
}

export interface LogAktivitas {
  id_log: number;
  id_user: number;
  aktivitas: string;
  waktu: string;
}
