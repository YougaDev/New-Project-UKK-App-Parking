// Backend PHP REST API Service
const BASE_URL = 'http://localhost/backend';

import type { User, Kendaraan, Tarif, AreaParkir, Transaksi, LogAktivitas } from '@/types';

// ============ AUTH ============
export const authApi = {
  async login(username: string, password: string): Promise<User | null> {
    try {
      const res = await fetch(`${BASE_URL}/login.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const json = await res.json();
      if (json.sukses) {
        localStorage.setItem('currentUser', JSON.stringify(json.data));
        return json.data;
      }
      return null;
    } catch (err) {
      console.error('Login error:', err);
      return null;
    }
  },
  logout() {
    localStorage.removeItem('currentUser');
  },
  getCurrentUser(): User | null {
    const d = localStorage.getItem('currentUser');
    return d ? JSON.parse(d) : null;
  },
};

// ============ GENERIC FETCH HELPERS ============
async function fetchGet<T>(endpoint: string): Promise<T[]> {
  try {
    const res = await fetch(`${BASE_URL}/${endpoint}`);
    return await res.json();
  } catch (err) {
    console.error(`GET ${endpoint} error:`, err);
    return [];
  }
}

async function fetchPost<T>(endpoint: string, data: any): Promise<T | null> {
  try {
    const res = await fetch(`${BASE_URL}/${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err) {
    console.error(`POST ${endpoint} error:`, err);
    return null;
  }
}

async function fetchPut(endpoint: string, data: any): Promise<boolean> {
  try {
    const res = await fetch(`${BASE_URL}/${endpoint}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    return json.sukses === true;
  } catch (err) {
    console.error(`PUT ${endpoint} error:`, err);
    return false;
  }
}

async function fetchDelete(endpoint: string, id: number, idParam: string = 'id'): Promise<boolean> {
  try {
    const res = await fetch(`${BASE_URL}/${endpoint}?${idParam}=${id}`, {
      method: 'DELETE',
    });
    const json = await res.json();
    return json.sukses === true;
  } catch (err) {
    console.error(`DELETE ${endpoint} error:`, err);
    return false;
  }
}

// ============ USER API ============
export const userApi = {
  getAll: () => fetchGet<User>('user.php'),
  create: (data: Omit<User, 'id_user'>) => fetchPost<any>('user.php', data),
  update: (data: User) => fetchPut('user.php', data),
  delete: (id: number) => fetchDelete('user.php', id),
};

// ============ KENDARAAN API ============
export const kendaraanApi = {
  getAll: () => fetchGet<Kendaraan>('kendaraan.php'),
  create: (data: Omit<Kendaraan, 'id_kendaraan'>) => fetchPost<any>('kendaraan.php', data),
  update: (data: Kendaraan) => fetchPut('kendaraan.php', data),
  delete: (id: number) => fetchDelete('kendaraan.php', id),
};

// ============ TARIF API ============
export const tarifApi = {
  getAll: () => fetchGet<Tarif>('tarif.php'),
  create: (data: Omit<Tarif, 'id_tarif'>) => fetchPost<any>('tarif.php', data),
  update: (data: Tarif) => fetchPut('tarif.php', data),
  delete: (id: number) => fetchDelete('tarif.php', id),
};

// ============ AREA PARKIR API ============
export const areaParkirApi = {
  getAll: () => fetchGet<AreaParkir>('area.php'),
  create: (data: Omit<AreaParkir, 'id_area'>) => fetchPost<any>('area.php', data),
  update: (data: AreaParkir) => fetchPut('area.php', data),
  delete: (id: number) => fetchDelete('area.php', id),
};

// ============ TRANSAKSI API ============
export const transaksiApi = {
  getAll: () => fetchGet<Transaksi>('transaksi.php'),
};

// ============ LOG API ============
export const logApi = {
  getAll: () => fetchGet<LogAktivitas>('log.php'),
};

// ============ TRANSAKSI HELPERS ============
export async function masukParkir(
  noPolisi: string,
  jenisKendaraan: string,
  warna: string,
  pemilik: string,
  idArea: number,
  idUser: number
): Promise<any> {
  return fetchPost('transaksi.php', {
    action: 'masuk',
    no_polisi: noPolisi,
    jenis_kendaraan: jenisKendaraan,
    warna,
    pemilik,
    id_area: idArea,
    id_user: idUser,
  });
}

export async function keluarParkir(idParkir: number, idUser: number): Promise<any> {
  return fetchPost('transaksi.php', {
    action: 'keluar',
    id_parkir: idParkir,
    id_user: idUser,
  });
}

// ============ LAPORAN API ============
export const laporanApi = {
  async get(dari: string, sampai: string) {
    try {
      const res = await fetch(`${BASE_URL}/laporan.php?dari=${dari}&sampai=${sampai}`);
      return await res.json();
    } catch (err) {
      console.error('Laporan error:', err);
      return { data: [], total_pendapatan: 0 };
    }
  },
};
