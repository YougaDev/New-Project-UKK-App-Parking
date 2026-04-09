-- ============================================
-- DATABASE PARKIR - UKK RPL
-- Import file ini di phpMyAdmin
-- ============================================

CREATE DATABASE IF NOT EXISTS db_parkir;
USE db_parkir;

-- 1. Tabel User
CREATE TABLE tb_user (
  id_user INT AUTO_INCREMENT PRIMARY KEY,
  nama_lengkap VARCHAR(100) NOT NULL,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin','petugas','owner') NOT NULL DEFAULT 'petugas',
  status_aktif TINYINT(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB;

-- 2. Tabel Kendaraan
CREATE TABLE tb_kendaraan (
  id_kendaraan INT AUTO_INCREMENT PRIMARY KEY,
  no_polisi VARCHAR(20) UNIQUE NOT NULL,
  jenis_kendaraan VARCHAR(30) NOT NULL,
  warna VARCHAR(30),
  pemilik VARCHAR(100)
) ENGINE=InnoDB;

-- 3. Tabel Tarif
CREATE TABLE tb_tarif (
  id_tarif INT AUTO_INCREMENT PRIMARY KEY,
  jenis_kendaraan ENUM('motor','mobil','lainnya') NOT NULL,
  tarif_per_jam DECIMAL(10,0) NOT NULL DEFAULT 0
) ENGINE=InnoDB;

-- 4. Tabel Area Parkir
CREATE TABLE tb_area_parkir (
  id_area INT AUTO_INCREMENT PRIMARY KEY,
  nama_area VARCHAR(100) NOT NULL,
  kapasitas INT NOT NULL DEFAULT 0,
  terisi INT NOT NULL DEFAULT 0
) ENGINE=InnoDB;

-- 5. Tabel Transaksi
CREATE TABLE tb_transaksi (
  id_parkir INT AUTO_INCREMENT PRIMARY KEY,
  id_kendaraan INT NOT NULL,
  waktu_masuk DATETIME NOT NULL,
  waktu_keluar DATETIME,
  id_tarif INT NOT NULL,
  durasi_jam INT DEFAULT 0,
  biaya_total DECIMAL(10,0) DEFAULT 0,
  status ENUM('masuk','keluar') NOT NULL DEFAULT 'masuk',
  id_user INT NOT NULL,
  id_area INT NOT NULL,
  FOREIGN KEY (id_kendaraan) REFERENCES tb_kendaraan(id_kendaraan),
  FOREIGN KEY (id_tarif) REFERENCES tb_tarif(id_tarif),
  FOREIGN KEY (id_user) REFERENCES tb_user(id_user),
  FOREIGN KEY (id_area) REFERENCES tb_area_parkir(id_area)
) ENGINE=InnoDB;

-- 6. Tabel Log Aktivitas
CREATE TABLE tb_log_aktivitas (
  id_log INT AUTO_INCREMENT PRIMARY KEY,
  id_user INT NOT NULL,
  aktivitas VARCHAR(255) NOT NULL,
  waktu DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_user) REFERENCES tb_user(id_user)
) ENGINE=InnoDB;

-- ============================================
-- DATA AWAL (SEED)
-- ============================================

INSERT INTO tb_user (nama_lengkap, username, password, role, status_aktif) VALUES
('Administrator', 'admin', 'admin123', 'admin', 1),
('Petugas Parkir', 'petugas', 'petugas123', 'petugas', 1),
('Owner Parkir', 'owner', 'owner123', 'owner', 1);

INSERT INTO tb_tarif (jenis_kendaraan, tarif_per_jam) VALUES
('motor', 2000),
('mobil', 5000),
('lainnya', 3000);

INSERT INTO tb_area_parkir (nama_area, kapasitas, terisi) VALUES
('Area A - Depan', 50, 0),
('Area B - Belakang', 30, 0),
('Area C - Basement', 100, 0);

-- Selesai! Database siap digunakan.
