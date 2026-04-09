const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, LevelFormat,
  HeadingLevel, BorderStyle, WidthType, ShadingType,
  PageNumber, PageBreak } = require('docx');

// ========== HELPERS ==========
const cellBorder = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const cellBorders = { top: cellBorder, bottom: cellBorder, left: cellBorder, right: cellBorder };
const cellMargins = { top: 60, bottom: 60, left: 100, right: 100 };

function heading(text, level = HeadingLevel.HEADING_1) {
  return new Paragraph({ heading: level, children: [new TextRun({ text, bold: true })] });
}
function para(text, opts = {}) {
  return new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text, size: 22, ...opts })] });
}
function boldPara(text) {
  return new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text, size: 22, bold: true })] });
}
function code(text) {
  const lines = text.split('\n');
  return lines.map(line => new Paragraph({
    spacing: { after: 0 },
    children: [new TextRun({ text: line || ' ', font: 'Courier New', size: 18 })],
  }));
}
function codeBlock(title, codeText) {
  return [
    new Paragraph({ spacing: { before: 200, after: 80 }, children: [new TextRun({ text: title, bold: true, size: 22, color: "1565C0" })] }),
    ...code(codeText),
    new Paragraph({ spacing: { after: 200 }, children: [] }),
  ];
}
function bullet(text, ref = "bullets") {
  return new Paragraph({ numbering: { reference: ref, level: 0 }, spacing: { after: 60 }, children: [new TextRun({ text, size: 22 })] });
}
function numberedItem(text) {
  return new Paragraph({ numbering: { reference: "numbers", level: 0 }, spacing: { after: 60 }, children: [new TextRun({ text, size: 22 })] });
}
function makeTable(headers, rows, colWidths) {
  const totalW = colWidths.reduce((a,b) => a+b, 0);
  const headerRow = new TableRow({
    children: headers.map((h, i) => new TableCell({
      borders: cellBorders, width: { size: colWidths[i], type: WidthType.DXA },
      shading: { fill: "1565C0", type: ShadingType.CLEAR },
      margins: cellMargins,
      children: [new Paragraph({ children: [new TextRun({ text: h, bold: true, size: 20, color: "FFFFFF", font: "Arial" })] })],
    })),
  });
  const dataRows = rows.map(row => new TableRow({
    children: row.map((cell, i) => new TableCell({
      borders: cellBorders, width: { size: colWidths[i], type: WidthType.DXA },
      margins: cellMargins,
      children: [new Paragraph({ children: [new TextRun({ text: String(cell), size: 20, font: "Arial" })] })],
    })),
  }));
  return new Table({ width: { size: totalW, type: WidthType.DXA }, columnWidths: colWidths, rows: [headerRow, ...dataRows] });
}

// ========== CONTENT ==========
const children = [];

// ===== COVER =====
children.push(
  new Paragraph({ spacing: { before: 3000 }, alignment: AlignmentType.CENTER, children: [] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 200 }, children: [new TextRun({ text: "DOKUMENTASI LENGKAP", size: 48, bold: true, color: "1565C0" })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 100 }, children: [new TextRun({ text: "APLIKASI PARKIR", size: 40, bold: true, color: "1565C0" })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 200 }, children: [new TextRun({ text: "Sistem Manajemen Parkir", size: 28, color: "666666" })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 100 }, children: [new TextRun({ text: "Ujian Kompetensi Keahlian (UKK) RPL", size: 24 })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 400 }, children: [new TextRun({ text: "React + Vite | PHP Native | MySQL", size: 22, color: "888888" })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Panduan Implementasi, Testing & Presentasi", size: 22, italics: true, color: "666666" })] }),
  new Paragraph({ children: [new PageBreak()] }),
);

// ===== DAFTAR ISI =====
children.push(
  heading("DAFTAR ISI"),
  ...[
    "BAB 1 - Persiapan & Instalasi Software",
    "BAB 2 - Struktur Folder Project",
    "BAB 3 - Database MySQL (SQL Lengkap)",
    "BAB 4 - Backend PHP Native (Semua File)",
    "BAB 5 - Frontend React (Semua File Kode)",
    "BAB 6 - Package & Module yang Diinstall",
    "BAB 7 - Urutan Terminal Command",
    "BAB 8 - Proses Testing Step-by-Step",
    "BAB 9 - Tipe Data: String, Decimal, Array, Integer",
    "BAB 10 - Mengatasi Error Saat Testing",
    "BAB 11 - Alur Script & Data Flow",
    "BAB 12 - Flowchart Lengkap",
    "BAB 13 - Panduan Presentasi UKK",
  ].map(t => bullet(t)),
  new Paragraph({ children: [new PageBreak()] }),
);

// ===== BAB 1: PERSIAPAN & INSTALASI =====
children.push(
  heading("BAB 1 - PERSIAPAN & INSTALASI SOFTWARE"),
  para("Berikut software yang WAJIB diinstall sebelum memulai:"),
  makeTable(
    ["No", "Software", "Versi", "Fungsi", "Download"],
    [
      ["1", "XAMPP", "8.2+", "Apache + MySQL + PHP", "apachefriends.org"],
      ["2", "Node.js", "18+ (LTS)", "Runtime JavaScript", "nodejs.org"],
      ["3", "VS Code", "Terbaru", "Code Editor", "code.visualstudio.com"],
      ["4", "Google Chrome", "Terbaru", "Browser Testing", "google.com/chrome"],
      ["5", "Git", "Terbaru", "Version Control", "git-scm.com"],
    ],
    [600, 1600, 1200, 2800, 2800]
  ),
  para(""),
  heading("1.1 Langkah Instalasi XAMPP", HeadingLevel.HEADING_2),
  numberedItem("Download XAMPP dari apachefriends.org"),
  numberedItem("Install XAMPP di C:\\xampp (default)"),
  numberedItem("Buka XAMPP Control Panel"),
  numberedItem("Klik Start pada Apache dan MySQL"),
  numberedItem("Buka browser, ketik localhost - pastikan muncul halaman XAMPP"),
  numberedItem("Buka localhost/phpmyadmin - pastikan bisa akses database"),
  para(""),
  heading("1.2 Langkah Instalasi Node.js", HeadingLevel.HEADING_2),
  numberedItem("Download Node.js LTS dari nodejs.org"),
  numberedItem("Install dengan pengaturan default"),
  numberedItem("Buka Command Prompt / Terminal"),
  numberedItem("Ketik: node --version (harus muncul versi)"),
  numberedItem("Ketik: npm --version (harus muncul versi)"),
  para(""),
  heading("1.3 Verifikasi Instalasi di Terminal", HeadingLevel.HEADING_2),
  ...codeBlock("Perintah verifikasi:", "node --version\n# Output: v18.x.x atau v20.x.x\n\nnpm --version\n# Output: 9.x.x atau 10.x.x\n\nphp --version\n# Output: PHP 8.2.x"),
  new Paragraph({ children: [new PageBreak()] }),
);

// ===== BAB 2: STRUKTUR FOLDER =====
children.push(
  heading("BAB 2 - STRUKTUR FOLDER PROJECT"),
  heading("2.1 Struktur Frontend (React)", HeadingLevel.HEADING_2),
  ...codeBlock("Folder: C:\\xampp\\htdocs\\parkir-frontend\\", `parkir-frontend/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.ts
├── postcss.config.js
├── tsconfig.json
├── tsconfig.app.json
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   ├── vite-env.d.ts
│   ├── lib/
│   │   └── utils.ts
│   ├── types/
│   │   └── index.ts
│   ├── contexts/
│   │   └── AuthContext.tsx
│   ├── services/
│   │   └── api.ts
│   ├── components/
│   │   ├── DashboardLayout.tsx
│   │   ├── NavLink.tsx
│   │   └── ui/  (shadcn components)
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── dialog.tsx
│   │       ├── input.tsx
│   │       ├── label.tsx
│   │       ├── progress.tsx
│   │       ├── select.tsx
│   │       ├── sidebar.tsx
│   │       └── ... (dll)
│   └── pages/
│       ├── Login.tsx
│       ├── Dashboard.tsx
│       ├── UserManagement.tsx
│       ├── TarifManagement.tsx
│       ├── AreaParkirManagement.tsx
│       ├── KendaraanManagement.tsx
│       ├── TransaksiPage.tsx
│       ├── LaporanPage.tsx
│       ├── LogAktivitas.tsx
│       └── NotFound.tsx`),
  heading("2.2 Struktur Backend (PHP)", HeadingLevel.HEADING_2),
  ...codeBlock("Folder: C:\\xampp\\htdocs\\backend\\", `backend/
├── config/
│   ├── koneksi.php
│   └── cors.php
├── auth/
│   ├── login.php
│   └── logout.php
├── user/
│   ├── index.php      (GET semua / POST tambah)
│   ├── update.php     (PUT edit)
│   └── delete.php     (DELETE hapus)
├── tarif/
│   ├── index.php
│   ├── update.php
│   └── delete.php
├── area_parkir/
│   ├── index.php
│   ├── update.php
│   └── delete.php
├── kendaraan/
│   ├── index.php
│   ├── update.php
│   └── delete.php
├── transaksi/
│   ├── masuk.php
│   ├── keluar.php
│   └── index.php
├── laporan/
│   └── index.php
└── log_aktivitas/
    └── index.php`),
  new Paragraph({ children: [new PageBreak()] }),
);

// ===== BAB 3: DATABASE SQL =====
children.push(
  heading("BAB 3 - DATABASE MySQL (SQL LENGKAP)"),
  para("Buka phpMyAdmin (localhost/phpmyadmin), buat database baru bernama db_parkir, lalu jalankan SQL berikut:"),
  heading("3.1 Buat Database", HeadingLevel.HEADING_2),
  ...codeBlock("SQL - Buat Database:", "CREATE DATABASE db_parkir;\nUSE db_parkir;"),
  heading("3.2 Tabel tb_user", HeadingLevel.HEADING_2),
  ...codeBlock("SQL - tb_user:", `CREATE TABLE tb_user (
  id_user INT AUTO_INCREMENT PRIMARY KEY,
  nama_lengkap VARCHAR(50) NOT NULL,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(100) NOT NULL,
  role ENUM('admin','petugas','owner') NOT NULL DEFAULT 'petugas',
  status_aktif TINYINT(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB;`),
  heading("3.3 Tabel tb_kendaraan", HeadingLevel.HEADING_2),
  ...codeBlock("SQL - tb_kendaraan:", `CREATE TABLE tb_kendaraan (
  id_kendaraan INT AUTO_INCREMENT PRIMARY KEY,
  no_polisi VARCHAR(15) NOT NULL,
  jenis_kendaraan VARCHAR(20) NOT NULL,
  warna VARCHAR(20),
  pemilik VARCHAR(100)
) ENGINE=InnoDB;`),
  heading("3.4 Tabel tb_tarif", HeadingLevel.HEADING_2),
  ...codeBlock("SQL - tb_tarif:", `CREATE TABLE tb_tarif (
  id_tarif INT AUTO_INCREMENT PRIMARY KEY,
  jenis_kendaraan ENUM('motor','mobil','lainnya') NOT NULL,
  tarif_per_jam DECIMAL(10,0) NOT NULL DEFAULT 0
) ENGINE=InnoDB;`),
  heading("3.5 Tabel tb_area_parkir", HeadingLevel.HEADING_2),
  ...codeBlock("SQL - tb_area_parkir:", `CREATE TABLE tb_area_parkir (
  id_area INT AUTO_INCREMENT PRIMARY KEY,
  nama_area VARCHAR(50) NOT NULL,
  kapasitas INT NOT NULL DEFAULT 0,
  terisi INT NOT NULL DEFAULT 0
) ENGINE=InnoDB;`),
  heading("3.6 Tabel tb_transaksi", HeadingLevel.HEADING_2),
  ...codeBlock("SQL - tb_transaksi:", `CREATE TABLE tb_transaksi (
  id_parkir INT AUTO_INCREMENT PRIMARY KEY,
  id_kendaraan INT NOT NULL,
  waktu_masuk DATETIME NOT NULL,
  waktu_keluar DATETIME NULL,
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
) ENGINE=InnoDB;`),
  heading("3.7 Tabel tb_log_aktivitas", HeadingLevel.HEADING_2),
  ...codeBlock("SQL - tb_log_aktivitas:", `CREATE TABLE tb_log_aktivitas (
  id_log INT AUTO_INCREMENT PRIMARY KEY,
  id_user INT NOT NULL,
  aktivitas VARCHAR(255) NOT NULL,
  waktu DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_user) REFERENCES tb_user(id_user)
) ENGINE=InnoDB;`),
  heading("3.8 Data Awal (Seed Data)", HeadingLevel.HEADING_2),
  ...codeBlock("SQL - Insert Data Awal:", `-- Data User Default
INSERT INTO tb_user (nama_lengkap, username, password, role, status_aktif) VALUES
('Administrator', 'admin', 'admin123', 'admin', 1),
('Petugas Parkir', 'petugas', 'petugas123', 'petugas', 1),
('Owner Parkir', 'owner', 'owner123', 'owner', 1);

-- Data Tarif Default
INSERT INTO tb_tarif (jenis_kendaraan, tarif_per_jam) VALUES
('motor', 2000),
('mobil', 5000),
('lainnya', 3000);

-- Data Area Parkir Default
INSERT INTO tb_area_parkir (nama_area, kapasitas, terisi) VALUES
('Area A - Depan', 50, 0),
('Area B - Belakang', 30, 0),
('Area C - Basement', 100, 0);`),
  new Paragraph({ children: [new PageBreak()] }),
);

// ===== BAB 4: BACKEND PHP =====
children.push(
  heading("BAB 4 - BACKEND PHP NATIVE (SEMUA FILE)"),
  para("Semua file PHP berikut ditulis di folder C:\\xampp\\htdocs\\backend\\"),
  
  heading("4.1 config/koneksi.php", HeadingLevel.HEADING_2),
  ...codeBlock("File: backend/config/koneksi.php", `<?php
// Koneksi ke database MySQL menggunakan MySQLi
$host = "localhost";      // String: alamat server
$user = "root";           // String: username MySQL
$pass = "";               // String: password (kosong di XAMPP)
$db   = "db_parkir";      // String: nama database

$conn = new mysqli($host, $user, $pass, $db);

// Cek koneksi
if ($conn->connect_error) {
    die(json_encode([
        "status" => "error",
        "message" => "Koneksi gagal: " . $conn->connect_error
    ]));
}

// Set charset UTF-8
$conn->set_charset("utf8");
?>`),

  heading("4.2 config/cors.php", HeadingLevel.HEADING_2),
  ...codeBlock("File: backend/config/cors.php", `<?php
// CORS Headers - agar frontend React bisa akses API
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json; charset=UTF-8");

// Handle preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}
?>`),

  heading("4.3 auth/login.php", HeadingLevel.HEADING_2),
  ...codeBlock("File: backend/auth/login.php", `<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/koneksi.php';

// Ambil data JSON dari request body
$data = json_decode(file_get_contents("php://input"), true);

// Validasi input
if (!isset($data['username']) || !isset($data['password'])) {
    echo json_encode(["status" => "error", "message" => "Username dan password wajib diisi"]);
    exit;
}

// Escape string untuk mencegah SQL Injection
$username = $conn->real_escape_string($data['username']);  // String
$password = $data['password'];  // String

// Query ke database dengan WHERE
$sql = "SELECT * FROM tb_user WHERE username = '$username' AND status_aktif = 1 LIMIT 1";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
    $user = $result->fetch_assoc();  // Array associative
    
    // Cek password (plain text untuk UKK)
    if ($user['password'] === $password) {
        // Catat log aktivitas
        $id_user = (int)$user['id_user'];  // Integer
        $log_sql = "INSERT INTO tb_log_aktivitas (id_user, aktivitas) 
                     VALUES ($id_user, 'Login - " . $user['role'] . "')";
        $conn->query($log_sql);
        
        // Hapus password dari response (keamanan)
        unset($user['password']);
        
        echo json_encode([
            "status" => "success",
            "data" => $user  // Array: data user
        ]);
    } else {
        echo json_encode([
            "status" => "error",
            "message" => "Password salah"
        ]);
    }
} else {
    echo json_encode([
        "status" => "error",
        "message" => "Username tidak ditemukan"
    ]);
}

$conn->close();
?>`),

  heading("4.4 auth/logout.php", HeadingLevel.HEADING_2),
  ...codeBlock("File: backend/auth/logout.php", `<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/koneksi.php';

$data = json_decode(file_get_contents("php://input"), true);

if (isset($data['id_user'])) {
    $id_user = (int)$data['id_user'];
    $sql = "INSERT INTO tb_log_aktivitas (id_user, aktivitas) VALUES ($id_user, 'Logout')";
    $conn->query($sql);
}

echo json_encode(["status" => "success", "message" => "Logout berhasil"]);
$conn->close();
?>`),

  heading("4.5 user/index.php (GET & POST)", HeadingLevel.HEADING_2),
  ...codeBlock("File: backend/user/index.php", `<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/koneksi.php';

$method = $_SERVER['REQUEST_METHOD'];  // String

if ($method === 'GET') {
    // GET - Ambil semua user
    $sql = "SELECT id_user, nama_lengkap, username, role, status_aktif FROM tb_user";
    $result = $conn->query($sql);
    
    $users = [];  // Array kosong
    while ($row = $result->fetch_assoc()) {
        $users[] = $row;  // Push ke array
    }
    
    echo json_encode(["status" => "success", "data" => $users]);

} elseif ($method === 'POST') {
    // POST - Tambah user baru
    $data = json_decode(file_get_contents("php://input"), true);
    
    $nama = $conn->real_escape_string($data['nama_lengkap']);   // String
    $uname = $conn->real_escape_string($data['username']);       // String
    $pass = $conn->real_escape_string($data['password']);         // String
    $role = $conn->real_escape_string($data['role']);             // String (ENUM)
    $status = isset($data['status_aktif']) ? (int)$data['status_aktif'] : 1;  // Integer
    
    $sql = "INSERT INTO tb_user (nama_lengkap, username, password, role, status_aktif)
            VALUES ('$nama', '$uname', '$pass', '$role', $status)";
    
    if ($conn->query($sql)) {
        echo json_encode([
            "status" => "success",
            "message" => "User berhasil ditambahkan",
            "data" => ["id_user" => $conn->insert_id]  // Integer: ID baru
        ]);
    } else {
        echo json_encode(["status" => "error", "message" => $conn->error]);
    }
}

$conn->close();
?>`),

  heading("4.6 user/update.php", HeadingLevel.HEADING_2),
  ...codeBlock("File: backend/user/update.php", `<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/koneksi.php';

$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data['id_user'])) {
    echo json_encode(["status" => "error", "message" => "ID user wajib"]);
    exit;
}

$id = (int)$data['id_user'];  // Integer
$fields = [];  // Array untuk menyimpan field yang diupdate

if (isset($data['nama_lengkap'])) $fields[] = "nama_lengkap='" . $conn->real_escape_string($data['nama_lengkap']) . "'";
if (isset($data['username'])) $fields[] = "username='" . $conn->real_escape_string($data['username']) . "'";
if (isset($data['password']) && $data['password'] !== '') $fields[] = "password='" . $conn->real_escape_string($data['password']) . "'";
if (isset($data['role'])) $fields[] = "role='" . $conn->real_escape_string($data['role']) . "'";
if (isset($data['status_aktif'])) $fields[] = "status_aktif=" . (int)$data['status_aktif'];

if (empty($fields)) {
    echo json_encode(["status" => "error", "message" => "Tidak ada data yang diubah"]);
    exit;
}

$sql = "UPDATE tb_user SET " . implode(', ', $fields) . " WHERE id_user = $id";

if ($conn->query($sql)) {
    echo json_encode(["status" => "success", "message" => "User berhasil diupdate"]);
} else {
    echo json_encode(["status" => "error", "message" => $conn->error]);
}

$conn->close();
?>`),

  heading("4.7 user/delete.php", HeadingLevel.HEADING_2),
  ...codeBlock("File: backend/user/delete.php", `<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/koneksi.php';

$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data['id_user'])) {
    echo json_encode(["status" => "error", "message" => "ID user wajib"]);
    exit;
}

$id = (int)$data['id_user'];  // Integer
$sql = "DELETE FROM tb_user WHERE id_user = $id";

if ($conn->query($sql)) {
    echo json_encode(["status" => "success", "message" => "User berhasil dihapus"]);
} else {
    echo json_encode(["status" => "error", "message" => $conn->error]);
}

$conn->close();
?>`),

  heading("4.8 tarif/index.php", HeadingLevel.HEADING_2),
  ...codeBlock("File: backend/tarif/index.php", `<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/koneksi.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $result = $conn->query("SELECT * FROM tb_tarif");
    $data = [];
    while ($row = $result->fetch_assoc()) $data[] = $row;
    echo json_encode(["status" => "success", "data" => $data]);

} elseif ($method === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    $jenis = $conn->real_escape_string($data['jenis_kendaraan']);  // String ENUM
    $tarif = (int)$data['tarif_per_jam'];  // Integer (dari DECIMAL)
    
    $sql = "INSERT INTO tb_tarif (jenis_kendaraan, tarif_per_jam) VALUES ('$jenis', $tarif)";
    if ($conn->query($sql)) {
        echo json_encode(["status" => "success", "data" => ["id_tarif" => $conn->insert_id]]);
    } else {
        echo json_encode(["status" => "error", "message" => $conn->error]);
    }
}
$conn->close();
?>`),

  heading("4.9 tarif/update.php & delete.php", HeadingLevel.HEADING_2),
  ...codeBlock("File: backend/tarif/update.php", `<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/koneksi.php';

$data = json_decode(file_get_contents("php://input"), true);
$id = (int)$data['id_tarif'];
$jenis = $conn->real_escape_string($data['jenis_kendaraan']);
$tarif = (int)$data['tarif_per_jam'];

$sql = "UPDATE tb_tarif SET jenis_kendaraan='$jenis', tarif_per_jam=$tarif WHERE id_tarif=$id";
echo json_encode($conn->query($sql) 
    ? ["status" => "success"] 
    : ["status" => "error", "message" => $conn->error]);
$conn->close();
?>`),
  ...codeBlock("File: backend/tarif/delete.php", `<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/koneksi.php';

$data = json_decode(file_get_contents("php://input"), true);
$id = (int)$data['id_tarif'];

$sql = "DELETE FROM tb_tarif WHERE id_tarif=$id";
echo json_encode($conn->query($sql) 
    ? ["status" => "success"] 
    : ["status" => "error", "message" => $conn->error]);
$conn->close();
?>`),

  heading("4.10 area_parkir/ (index, update, delete)", HeadingLevel.HEADING_2),
  ...codeBlock("File: backend/area_parkir/index.php", `<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/koneksi.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $result = $conn->query("SELECT * FROM tb_area_parkir");
    $data = [];
    while ($row = $result->fetch_assoc()) $data[] = $row;
    echo json_encode(["status" => "success", "data" => $data]);
} elseif ($method === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    $nama = $conn->real_escape_string($data['nama_area']);
    $kap = (int)$data['kapasitas'];
    $isi = (int)$data['terisi'];
    $sql = "INSERT INTO tb_area_parkir (nama_area, kapasitas, terisi) VALUES ('$nama', $kap, $isi)";
    if ($conn->query($sql)) {
        echo json_encode(["status" => "success", "data" => ["id_area" => $conn->insert_id]]);
    } else {
        echo json_encode(["status" => "error", "message" => $conn->error]);
    }
}
$conn->close();
?>`),
  ...codeBlock("File: backend/area_parkir/update.php", `<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/koneksi.php';

$data = json_decode(file_get_contents("php://input"), true);
$id = (int)$data['id_area'];
$nama = $conn->real_escape_string($data['nama_area']);
$kap = (int)$data['kapasitas'];
$isi = (int)$data['terisi'];

$sql = "UPDATE tb_area_parkir SET nama_area='$nama', kapasitas=$kap, terisi=$isi WHERE id_area=$id";
echo json_encode($conn->query($sql) ? ["status" => "success"] : ["status" => "error", "message" => $conn->error]);
$conn->close();
?>`),
  ...codeBlock("File: backend/area_parkir/delete.php", `<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/koneksi.php';

$data = json_decode(file_get_contents("php://input"), true);
$id = (int)$data['id_area'];
$sql = "DELETE FROM tb_area_parkir WHERE id_area=$id";
echo json_encode($conn->query($sql) ? ["status" => "success"] : ["status" => "error", "message" => $conn->error]);
$conn->close();
?>`),

  heading("4.11 kendaraan/ (index, update, delete)", HeadingLevel.HEADING_2),
  ...codeBlock("File: backend/kendaraan/index.php", `<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/koneksi.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $result = $conn->query("SELECT * FROM tb_kendaraan");
    $data = [];
    while ($row = $result->fetch_assoc()) $data[] = $row;
    echo json_encode(["status" => "success", "data" => $data]);
} elseif ($method === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    $nopol = $conn->real_escape_string($data['no_polisi']);
    $jenis = $conn->real_escape_string($data['jenis_kendaraan']);
    $warna = $conn->real_escape_string($data['warna']);
    $pemilik = $conn->real_escape_string($data['pemilik']);
    $sql = "INSERT INTO tb_kendaraan (no_polisi, jenis_kendaraan, warna, pemilik) 
            VALUES ('$nopol', '$jenis', '$warna', '$pemilik')";
    if ($conn->query($sql)) {
        echo json_encode(["status" => "success", "data" => ["id_kendaraan" => $conn->insert_id]]);
    } else {
        echo json_encode(["status" => "error", "message" => $conn->error]);
    }
}
$conn->close();
?>`),
  ...codeBlock("File: backend/kendaraan/update.php", `<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/koneksi.php';

$data = json_decode(file_get_contents("php://input"), true);
$id = (int)$data['id_kendaraan'];
$nopol = $conn->real_escape_string($data['no_polisi']);
$jenis = $conn->real_escape_string($data['jenis_kendaraan']);
$warna = $conn->real_escape_string($data['warna']);
$pemilik = $conn->real_escape_string($data['pemilik']);

$sql = "UPDATE tb_kendaraan SET no_polisi='$nopol', jenis_kendaraan='$jenis', warna='$warna', pemilik='$pemilik' WHERE id_kendaraan=$id";
echo json_encode($conn->query($sql) ? ["status" => "success"] : ["status" => "error", "message" => $conn->error]);
$conn->close();
?>`),
  ...codeBlock("File: backend/kendaraan/delete.php", `<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/koneksi.php';

$data = json_decode(file_get_contents("php://input"), true);
$id = (int)$data['id_kendaraan'];
$sql = "DELETE FROM tb_kendaraan WHERE id_kendaraan=$id";
echo json_encode($conn->query($sql) ? ["status" => "success"] : ["status" => "error", "message" => $conn->error]);
$conn->close();
?>`),

  heading("4.12 transaksi/masuk.php", HeadingLevel.HEADING_2),
  ...codeBlock("File: backend/transaksi/masuk.php", `<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/koneksi.php';

$data = json_decode(file_get_contents("php://input"), true);

// Data dari form input
$no_polisi = $conn->real_escape_string($data['no_polisi']);          // String
$jenis = $conn->real_escape_string($data['jenis_kendaraan']);        // String
$warna = $conn->real_escape_string($data['warna'] ?? '');            // String
$pemilik = $conn->real_escape_string($data['pemilik'] ?? '');        // String
$id_area = (int)$data['id_area'];                                     // Integer
$id_user = (int)$data['id_user'];                                     // Integer

// 1. Cek apakah kendaraan sudah terdaftar
$cek = $conn->query("SELECT id_kendaraan FROM tb_kendaraan WHERE no_polisi = '$no_polisi' LIMIT 1");
if ($cek->num_rows > 0) {
    $kendaraan = $cek->fetch_assoc();
    $id_kendaraan = (int)$kendaraan['id_kendaraan'];  // Integer
} else {
    // Tambah kendaraan baru
    $conn->query("INSERT INTO tb_kendaraan (no_polisi, jenis_kendaraan, warna, pemilik) 
                  VALUES ('$no_polisi', '$jenis', '$warna', '$pemilik')");
    $id_kendaraan = $conn->insert_id;  // Integer: auto-increment ID
}

// 2. Ambil tarif berdasarkan jenis kendaraan
$tarif_q = $conn->query("SELECT id_tarif FROM tb_tarif WHERE jenis_kendaraan = '$jenis' LIMIT 1");
$tarif = $tarif_q->fetch_assoc();
$id_tarif = $tarif ? (int)$tarif['id_tarif'] : 1;  // Integer

// 3. Simpan transaksi masuk
$sql = "INSERT INTO tb_transaksi (id_kendaraan, waktu_masuk, id_tarif, status, id_user, id_area)
        VALUES ($id_kendaraan, NOW(), $id_tarif, 'masuk', $id_user, $id_area)";

if ($conn->query($sql)) {
    // 4. Update area terisi +1
    $conn->query("UPDATE tb_area_parkir SET terisi = terisi + 1 WHERE id_area = $id_area");
    
    // 5. Catat log
    $conn->query("INSERT INTO tb_log_aktivitas (id_user, aktivitas) 
                  VALUES ($id_user, 'Kendaraan masuk: $no_polisi')");
    
    echo json_encode([
        "status" => "success",
        "data" => ["id_parkir" => $conn->insert_id]
    ]);
} else {
    echo json_encode(["status" => "error", "message" => $conn->error]);
}

$conn->close();
?>`),

  heading("4.13 transaksi/keluar.php", HeadingLevel.HEADING_2),
  ...codeBlock("File: backend/transaksi/keluar.php", `<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/koneksi.php';

$data = json_decode(file_get_contents("php://input"), true);
$id_parkir = (int)$data['id_parkir'];  // Integer
$id_user = (int)$data['id_user'];       // Integer

// 1. Ambil data transaksi
$trx = $conn->query("SELECT t.*, k.no_polisi, tr.tarif_per_jam 
                      FROM tb_transaksi t 
                      JOIN tb_kendaraan k ON t.id_kendaraan = k.id_kendaraan
                      JOIN tb_tarif tr ON t.id_tarif = tr.id_tarif
                      WHERE t.id_parkir = $id_parkir AND t.status = 'masuk'
                      LIMIT 1");

if ($trx->num_rows === 0) {
    echo json_encode(["status" => "error", "message" => "Transaksi tidak ditemukan"]);
    exit;
}

$row = $trx->fetch_assoc();  // Array associative

// 2. Hitung durasi dan biaya
// TIMESTAMPDIFF menghitung selisih dalam detik
// CEIL membulatkan ke atas, GREATEST minimal 1 jam
$sql_update = "UPDATE tb_transaksi SET 
    waktu_keluar = NOW(),
    durasi_jam = GREATEST(1, CEIL(TIMESTAMPDIFF(SECOND, waktu_masuk, NOW()) / 3600)),
    biaya_total = GREATEST(1, CEIL(TIMESTAMPDIFF(SECOND, waktu_masuk, NOW()) / 3600)) * {$row['tarif_per_jam']},
    status = 'keluar'
    WHERE id_parkir = $id_parkir";

if ($conn->query($sql_update)) {
    // 3. Update area terisi -1
    $id_area = (int)$row['id_area'];
    $conn->query("UPDATE tb_area_parkir SET terisi = GREATEST(0, terisi - 1) WHERE id_area = $id_area");
    
    // 4. Catat log
    $conn->query("INSERT INTO tb_log_aktivitas (id_user, aktivitas) 
                  VALUES ($id_user, 'Kendaraan keluar: {$row['no_polisi']}')");
    
    // 5. Ambil data terbaru untuk struk
    $updated = $conn->query("SELECT t.*, k.no_polisi, k.jenis_kendaraan, tr.tarif_per_jam, a.nama_area
                             FROM tb_transaksi t
                             JOIN tb_kendaraan k ON t.id_kendaraan = k.id_kendaraan
                             JOIN tb_tarif tr ON t.id_tarif = tr.id_tarif
                             JOIN tb_area_parkir a ON t.id_area = a.id_area
                             WHERE t.id_parkir = $id_parkir");
    
    echo json_encode([
        "status" => "success",
        "data" => $updated->fetch_assoc()  // Array: data lengkap untuk struk
    ]);
} else {
    echo json_encode(["status" => "error", "message" => $conn->error]);
}

$conn->close();
?>`),

  heading("4.14 transaksi/index.php", HeadingLevel.HEADING_2),
  ...codeBlock("File: backend/transaksi/index.php", `<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/koneksi.php';

$sql = "SELECT t.*, k.no_polisi, k.jenis_kendaraan, a.nama_area
        FROM tb_transaksi t
        JOIN tb_kendaraan k ON t.id_kendaraan = k.id_kendaraan
        JOIN tb_area_parkir a ON t.id_area = a.id_area
        ORDER BY t.id_parkir DESC";

$result = $conn->query($sql);
$data = [];
while ($row = $result->fetch_assoc()) $data[] = $row;
echo json_encode(["status" => "success", "data" => $data]);
$conn->close();
?>`),

  heading("4.15 laporan/index.php", HeadingLevel.HEADING_2),
  ...codeBlock("File: backend/laporan/index.php", `<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/koneksi.php';

$from = isset($_GET['from']) ? $conn->real_escape_string($_GET['from']) : '';
$to = isset($_GET['to']) ? $conn->real_escape_string($_GET['to']) : '';

$where = "";
if ($from && $to) {
    $where = "WHERE DATE(t.waktu_masuk) BETWEEN '$from' AND '$to'";
} elseif ($from) {
    $where = "WHERE DATE(t.waktu_masuk) >= '$from'";
} elseif ($to) {
    $where = "WHERE DATE(t.waktu_masuk) <= '$to'";
}

$sql = "SELECT t.*, k.no_polisi, k.jenis_kendaraan
        FROM tb_transaksi t
        JOIN tb_kendaraan k ON t.id_kendaraan = k.id_kendaraan
        $where
        ORDER BY t.waktu_masuk DESC";

$result = $conn->query($sql);
$data = [];
$totalPendapatan = 0;
while ($row = $result->fetch_assoc()) {
    $data[] = $row;
    $totalPendapatan += (int)$row['biaya_total'];  // Decimal dijumlah
}

echo json_encode([
    "status" => "success",
    "data" => $data,                    // Array of objects
    "total_kendaraan" => count($data),  // Integer
    "total_pendapatan" => $totalPendapatan  // Integer (dari Decimal)
]);
$conn->close();
?>`),

  heading("4.16 log_aktivitas/index.php", HeadingLevel.HEADING_2),
  ...codeBlock("File: backend/log_aktivitas/index.php", `<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/koneksi.php';

$sql = "SELECT l.*, u.nama_lengkap 
        FROM tb_log_aktivitas l 
        JOIN tb_user u ON l.id_user = u.id_user 
        ORDER BY l.waktu DESC 
        LIMIT 100";

$result = $conn->query($sql);
$data = [];
while ($row = $result->fetch_assoc()) $data[] = $row;
echo json_encode(["status" => "success", "data" => $data]);
$conn->close();
?>`),
  new Paragraph({ children: [new PageBreak()] }),
);

// ===== BAB 5: FRONTEND REACT =====
children.push(
  heading("BAB 5 - FRONTEND REACT (SEMUA FILE KODE)"),
  para("Berikut semua file yang harus diketik untuk frontend React. File-file ini berada di folder src/"),

  heading("5.1 index.html", HeadingLevel.HEADING_2),
  ...codeBlock("File: index.html (root folder)", `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Parkir - Sistem Manajemen Parkir</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`),

  heading("5.2 src/main.tsx", HeadingLevel.HEADING_2),
  ...codeBlock("File: src/main.tsx", `import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);`),

  heading("5.3 src/types/index.ts (Tipe Data TypeScript)", HeadingLevel.HEADING_2),
  para("File ini mendefinisikan tipe data yang digunakan di seluruh aplikasi:"),
  ...codeBlock("File: src/types/index.ts", `export type Role = 'admin' | 'petugas' | 'owner';  // String literal union

export interface User {
  id_user: number;           // Integer
  nama_lengkap: string;      // String
  username: string;           // String
  password: string;           // String
  role: Role;                 // String (ENUM)
  status_aktif: number;       // Integer (0 atau 1)
}

export interface Kendaraan {
  id_kendaraan: number;       // Integer
  no_polisi: string;          // String
  jenis_kendaraan: string;    // String
  warna: string;              // String
  pemilik: string;            // String
}

export interface Tarif {
  id_tarif: number;                                    // Integer
  jenis_kendaraan: 'motor' | 'mobil' | 'lainnya';     // String ENUM
  tarif_per_jam: number;                               // Decimal (angka)
}

export interface AreaParkir {
  id_area: number;            // Integer
  nama_area: string;          // String
  kapasitas: number;          // Integer
  terisi: number;             // Integer
}

export interface Transaksi {
  id_parkir: number;          // Integer
  id_kendaraan: number;       // Integer (Foreign Key)
  waktu_masuk: string;        // String (ISO DateTime)
  waktu_keluar: string | null; // String atau null
  id_tarif: number;           // Integer (Foreign Key)
  durasi_jam: number;         // Integer
  biaya_total: number;        // Decimal (angka)
  status: 'masuk' | 'keluar'; // String ENUM
  id_user: number;            // Integer (Foreign Key)
  id_area: number;            // Integer (Foreign Key)
}

export interface LogAktivitas {
  id_log: number;             // Integer
  id_user: number;            // Integer (Foreign Key)
  aktivitas: string;          // String
  waktu: string;              // String (ISO DateTime)
}`),

  heading("5.4 src/services/api.ts (Koneksi ke Backend)", HeadingLevel.HEADING_2),
  para("File ini menghubungkan React ke PHP backend menggunakan fetch API:"),
  ...codeBlock("File: src/services/api.ts", `import type { User, Kendaraan, Tarif, AreaParkir, Transaksi, LogAktivitas } from '@/types';

// URL backend PHP - sesuaikan jika berbeda
const BASE_URL = 'http://localhost/backend';

// ============ FETCH HELPER ============
// Function generic untuk request ke API
async function api<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const res = await fetch(BASE_URL + endpoint, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const json = await res.json();
  if (json.status === 'error') throw new Error(json.message);
  return json.data;
}

// ============ AUTH API ============
export const authApi = {
  async login(username: string, password: string): Promise<User | null> {
    try {
      const user = await api<User>('/auth/login.php', {
        method: 'POST',
        body: JSON.stringify({ username, password }),  // Object -> JSON String
      });
      localStorage.setItem('currentUser', JSON.stringify(user));
      return user;
    } catch {
      return null;
    }
  },

  async logout() {
    const user = authApi.getCurrentUser();
    if (user) {
      await api('/auth/logout.php', {
        method: 'POST',
        body: JSON.stringify({ id_user: user.id_user }),
      });
    }
    localStorage.removeItem('currentUser');
  },

  getCurrentUser(): User | null {
    const d = localStorage.getItem('currentUser');  // String atau null
    return d ? JSON.parse(d) : null;  // Parse JSON String -> Object
  }
};

// ============ CRUD FUNCTIONS ============
export const userApi = {
  getAll: () => api<User[]>('/user/index.php'),
  create: (data: Omit<User, 'id_user'>) => api<any>('/user/index.php', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: number, data: Partial<User>) => api<any>('/user/update.php', { method: 'PUT', body: JSON.stringify({ id_user: id, ...data }) }),
  delete: (id: number) => api<any>('/user/delete.php', { method: 'DELETE', body: JSON.stringify({ id_user: id }) }),
};

export const tarifApi = {
  getAll: () => api<Tarif[]>('/tarif/index.php'),
  create: (data: Omit<Tarif, 'id_tarif'>) => api<any>('/tarif/index.php', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: number, data: Partial<Tarif>) => api<any>('/tarif/update.php', { method: 'PUT', body: JSON.stringify({ id_tarif: id, ...data }) }),
  delete: (id: number) => api<any>('/tarif/delete.php', { method: 'DELETE', body: JSON.stringify({ id_tarif: id }) }),
};

export const areaParkirApi = {
  getAll: () => api<AreaParkir[]>('/area_parkir/index.php'),
  create: (data: Omit<AreaParkir, 'id_area'>) => api<any>('/area_parkir/index.php', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: number, data: Partial<AreaParkir>) => api<any>('/area_parkir/update.php', { method: 'PUT', body: JSON.stringify({ id_area: id, ...data }) }),
  delete: (id: number) => api<any>('/area_parkir/delete.php', { method: 'DELETE', body: JSON.stringify({ id_area: id }) }),
};

export const kendaraanApi = {
  getAll: () => api<Kendaraan[]>('/kendaraan/index.php'),
  create: (data: Omit<Kendaraan, 'id_kendaraan'>) => api<any>('/kendaraan/index.php', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: number, data: Partial<Kendaraan>) => api<any>('/kendaraan/update.php', { method: 'PUT', body: JSON.stringify({ id_kendaraan: id, ...data }) }),
  delete: (id: number) => api<any>('/kendaraan/delete.php', { method: 'DELETE', body: JSON.stringify({ id_kendaraan: id }) }),
};

export const transaksiApi = {
  getAll: () => api<Transaksi[]>('/transaksi/index.php'),
  masuk: (data: any) => api<any>('/transaksi/masuk.php', { method: 'POST', body: JSON.stringify(data) }),
  keluar: (id_parkir: number, id_user: number) => api<any>('/transaksi/keluar.php', { method: 'POST', body: JSON.stringify({ id_parkir, id_user }) }),
};

export const logApi = {
  getAll: () => api<LogAktivitas[]>('/log_aktivitas/index.php'),
};

export const laporanApi = {
  get: (from?: string, to?: string) => {
    let url = '/laporan/index.php';
    const params = [];
    if (from) params.push('from=' + from);
    if (to) params.push('to=' + to);
    if (params.length) url += '?' + params.join('&');
    return api<any>(url);
  }
};`),

  heading("5.5 src/contexts/AuthContext.tsx", HeadingLevel.HEADING_2),
  ...codeBlock("File: src/contexts/AuthContext.tsx", `import React, { createContext, useContext, useState, useCallback } from 'react';
import { authApi } from '@/services/api';
import type { User } from '@/types';

// Interface = kontrak tipe data
interface AuthContextType {
  user: User | null;          // Object User atau null
  login: (username: string, password: string) => boolean;
  logout: () => void;
}

// createContext = buat state global
const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  // useState = state management React
  const [user, setUser] = useState<User | null>(authApi.getCurrentUser());

  // useCallback = memoize function agar tidak re-render
  const login = useCallback((username: string, password: string) => {
    const u = authApi.login(username, password);
    setUser(u);
    return !!u;  // Convert ke boolean
  }, []);

  const logout = useCallback(() => {
    authApi.logout();
    setUser(null);
  }, []);

  // Provider = bagikan state ke semua child component
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom Hook = akses auth dari komponen manapun
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}`),

  heading("5.6 src/App.tsx (Router & Proteksi Route)", HeadingLevel.HEADING_2),
  ...codeBlock("File: src/App.tsx", `import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import UserManagement from "./pages/UserManagement";
import TarifManagement from "./pages/TarifManagement";
import AreaParkirManagement from "./pages/AreaParkirManagement";
import KendaraanManagement from "./pages/KendaraanManagement";
import LogAktivitas from "./pages/LogAktivitas";
import TransaksiPage from "./pages/TransaksiPage";
import LaporanPage from "./pages/LaporanPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// ProtectedRoute = cek login & role sebelum tampilkan halaman
function ProtectedRoute({ children, roles }: { children: React.ReactNode; roles?: string[] }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/" replace />;  // Belum login -> ke Login
  if (roles && !roles.includes(user.role)) return <Navigate to="/dashboard" replace />;
  return <>{children}</>;
}

function AppRoutes() {
  const { user } = useAuth();
  return (
    <Routes>
      <Route path="/" element={user ? <Navigate to="/dashboard" replace /> : <Login />} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/users" element={<ProtectedRoute roles={['admin']}><UserManagement /></ProtectedRoute>} />
      <Route path="/tarif" element={<ProtectedRoute roles={['admin']}><TarifManagement /></ProtectedRoute>} />
      <Route path="/area-parkir" element={<ProtectedRoute roles={['admin']}><AreaParkirManagement /></ProtectedRoute>} />
      <Route path="/kendaraan" element={<ProtectedRoute roles={['admin']}><KendaraanManagement /></ProtectedRoute>} />
      <Route path="/log-aktivitas" element={<ProtectedRoute roles={['admin']}><LogAktivitas /></ProtectedRoute>} />
      <Route path="/transaksi" element={<ProtectedRoute roles={['petugas']}><TransaksiPage /></ProtectedRoute>} />
      <Route path="/laporan" element={<ProtectedRoute roles={['owner']}><LaporanPage /></ProtectedRoute>} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;`),

  heading("5.7 src/pages/Login.tsx", HeadingLevel.HEADING_2),
  ...codeBlock("File: src/pages/Login.tsx", `import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ParkingCircle, Loader2 } from 'lucide-react';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  // State = variabel yang bisa berubah di React
  const [username, setUsername] = useState('');    // String state
  const [password, setPassword] = useState('');    // String state
  const [error, setError] = useState('');          // String state
  const [loading, setLoading] = useState(false);   // Boolean state

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();      // Mencegah halaman refresh
    setError('');
    setLoading(true);
    
    await new Promise(r => setTimeout(r, 500));  // Delay 500ms
    
    const success = login(username, password);   // Boolean
    setLoading(false);
    
    if (success) {
      navigate('/dashboard');  // Redirect ke dashboard
    } else {
      setError('Username atau password salah!');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md shadow-lg border-0 bg-card">
        <CardHeader className="text-center pb-2">
          <div className="mx-auto mb-3 h-16 w-16 rounded-2xl bg-primary flex items-center justify-center">
            <ParkingCircle className="h-9 w-9 text-primary-foreground" />
          </div>
          <CardTitle className="text-2xl font-bold">Parkir</CardTitle>
          <CardDescription>Sistem Manajemen Parkir</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 rounded-lg bg-destructive/10 text-destructive text-sm text-center font-medium">
                {error}
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input id="username" value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="Masukkan username" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Masukkan password" required />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
              {loading ? 'Memproses...' : 'Login'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}`),

  heading("5.8 src/pages/Dashboard.tsx", HeadingLevel.HEADING_2),
  ...codeBlock("File: src/pages/Dashboard.tsx", `import { useAuth } from '@/contexts/AuthContext';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { userApi, transaksiApi, areaParkirApi, kendaraanApi } from '@/services/api';
import { Car, Users, MapPin, DollarSign, ArrowUpRight, ArrowDownLeft } from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();
  // Ambil semua data dari API - hasilnya berupa Array
  const transactions = transaksiApi.getAll();     // Array<Transaksi>
  const areas = areaParkirApi.getAll();           // Array<AreaParkir>
  const users = userApi.getAll();                 // Array<User>
  const kendaraan = kendaraanApi.getAll();        // Array<Kendaraan>

  // filter() = menyaring array berdasarkan kondisi
  const totalMasuk = transactions.filter(t => t.status === 'masuk').length;  // Integer
  const totalKeluar = transactions.filter(t => t.status === 'keluar').length;
  
  // reduce() = menjumlahkan nilai dalam array
  const totalPendapatan = transactions.reduce((sum, t) => sum + t.biaya_total, 0);  // Decimal
  const totalKapasitas = areas.reduce((sum, a) => sum + a.kapasitas, 0);
  const totalTerisi = areas.reduce((sum, a) => sum + a.terisi, 0);

  // Array of Objects untuk stats card
  const stats = [
    { label: 'Kendaraan Masuk', value: totalMasuk, icon: ArrowDownLeft, color: 'text-info' },
    { label: 'Kendaraan Keluar', value: totalKeluar, icon: ArrowUpRight, color: 'text-success' },
    { label: 'Total Pendapatan', value: 'Rp ' + totalPendapatan.toLocaleString('id-ID'), icon: DollarSign, color: 'text-warning' },
    // Spread operator (...) = gabungkan array
    ...(user?.role === 'admin' ? [
      { label: 'Total User', value: users.length, icon: Users, color: 'text-primary' },
      { label: 'Total Kendaraan', value: kendaraan.length, icon: Car, color: 'text-accent' },
      { label: 'Slot Parkir', value: totalTerisi + '/' + totalKapasitas, icon: MapPin, color: 'text-destructive' },
    ] : [
      { label: 'Slot Parkir', value: totalTerisi + '/' + totalKapasitas, icon: MapPin, color: 'text-primary' },
    ]),
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Selamat datang, {user?.nama_lengkap}</p>
        </div>
        {/* map() = loop array untuk render komponen */}
        <div className="dashboard-grid">
          {stats.map((s) => (
            <Card key={s.label} className="border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{s.label}</CardTitle>
                <s.icon className={'h-5 w-5 ' + s.color} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{s.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}`),

  heading("5.9 src/pages/TransaksiPage.tsx (Masuk/Keluar/Struk)", HeadingLevel.HEADING_2),
  ...codeBlock("File: src/pages/TransaksiPage.tsx", `import { useState, useRef } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAuth } from '@/contexts/AuthContext';
import { transaksiApi, kendaraanApi, tarifApi, areaParkirApi, masukParkir, keluarParkir } from '@/services/api';
import { ArrowDownLeft, ArrowUpRight, Printer } from 'lucide-react';

export default function TransaksiPage() {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState(transaksiApi.getAll());
  const [noPolisi, setNoPolisi] = useState('');        // String
  const [jenisKendaraan, setJenisKendaraan] = useState('motor');  // String
  const [warna, setWarna] = useState('');               // String
  const [pemilik, setPemilik] = useState('');            // String
  const [idArea, setIdArea] = useState('');              // String (diconvert ke Integer)
  const [struk, setStruk] = useState<any>(null);        // Object atau null

  const areas = areaParkirApi.getAll();  // Array<AreaParkir>
  const refresh = () => setTransactions(transaksiApi.getAll());

  // Handler kendaraan masuk
  const handleMasuk = () => {
    if (!noPolisi || !idArea || !user) return;
    masukParkir(noPolisi, jenisKendaraan, warna, pemilik, Number(idArea), user.id_user);
    setNoPolisi(''); setWarna(''); setPemilik('');
    refresh();
  };

  // Handler kendaraan keluar + tampilkan struk
  const handleKeluar = (idParkir: number) => {
    if (!user) return;
    const result = keluarParkir(idParkir, user.id_user);
    if (result) {
      const k = kendaraanApi.getById(result.id_kendaraan);
      const t = tarifApi.getById(result.id_tarif);
      const a = areaParkirApi.getById(result.id_area);
      setStruk({
        ...result,                          // Spread: copy semua property
        no_polisi: k?.no_polisi,            // Optional chaining
        jenis: k?.jenis_kendaraan,
        tarif_per_jam: t?.tarif_per_jam,    // Decimal
        area: a?.nama_area,
      });
    }
    refresh();
  };

  // Cetak struk menggunakan window.print()
  const cetakStruk = () => { window.print(); };

  // filter() = array method untuk menyaring
  const masukList = transactions.filter(t => t.status === 'masuk');

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Transaksi Parkir</h1>
        {/* Form Input Kendaraan Masuk */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <ArrowDownLeft className="h-5 w-5 text-info" /> Kendaraan Masuk
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <Label>No. Polisi</Label>
                <Input value={noPolisi}
                  onChange={e => setNoPolisi(e.target.value.toUpperCase())}
                  placeholder="B 1234 ABC" />
              </div>
              <div>
                <Label>Jenis Kendaraan</Label>
                <Select value={jenisKendaraan} onValueChange={setJenisKendaraan}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="motor">Motor</SelectItem>
                    <SelectItem value="mobil">Mobil</SelectItem>
                    <SelectItem value="lainnya">Lainnya</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div><Label>Warna</Label><Input value={warna} onChange={e => setWarna(e.target.value)} /></div>
              <div><Label>Pemilik</Label><Input value={pemilik} onChange={e => setPemilik(e.target.value)} /></div>
              <div>
                <Label>Area Parkir</Label>
                <Select value={idArea} onValueChange={setIdArea}>
                  <SelectTrigger><SelectValue placeholder="Pilih area" /></SelectTrigger>
                  <SelectContent>
                    {areas.map(a => (
                      <SelectItem key={a.id_area} value={String(a.id_area)}>
                        {a.nama_area} ({a.terisi}/{a.kapasitas})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end">
                <Button onClick={handleMasuk} className="w-full">
                  <ArrowDownLeft className="h-4 w-4 mr-2" /> Catat Masuk
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabel Kendaraan Sedang Parkir */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">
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
                    <tr><td colSpan={4} className="text-center py-8 text-muted-foreground">
                      Tidak ada kendaraan parkir
                    </td></tr>
                  ) : masukList.map(t => {
                    const k = kendaraanApi.getById(t.id_kendaraan);
                    const a = areaParkirApi.getById(t.id_area);
                    return (
                      <tr key={t.id_parkir} className="border-b last:border-0">
                        <td className="py-3 px-4 font-medium">{k?.no_polisi || '-'}</td>
                        <td className="py-3 px-4">{new Date(t.waktu_masuk).toLocaleString('id-ID')}</td>
                        <td className="py-3 px-4">{a?.nama_area || '-'}</td>
                        <td className="py-3 px-4 text-right">
                          <Button size="sm" variant="outline" onClick={() => handleKeluar(t.id_parkir)}>
                            <ArrowUpRight className="h-4 w-4 mr-1" /> Keluar
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Modal Struk Parkir */}
        {struk && (
          <div className="fixed inset-0 bg-foreground/50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-sm border-0 shadow-xl">
              <CardContent className="p-6">
                <div className="text-center mb-4">
                  <h2 className="text-xl font-bold">STRUK PARKIR</h2>
                  <p className="text-sm text-muted-foreground">Parkir</p>
                  <div className="border-t border-dashed my-3" />
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>No. Polisi</span><span className="font-medium">{struk.no_polisi}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Jenis</span><span className="capitalize">{struk.jenis}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Masuk</span><span>{new Date(struk.waktu_masuk).toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Keluar</span><span>{new Date(struk.waktu_keluar).toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Durasi</span><span>{struk.durasi_jam} jam</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tarif/jam</span><span>Rp {struk.tarif_per_jam?.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="border-t border-dashed my-2" />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span><span>Rp {struk.biaya_total.toLocaleString('id-ID')}</span>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <Button onClick={cetakStruk} className="flex-1">
                    <Printer className="h-4 w-4 mr-2" /> Cetak
                  </Button>
                  <Button variant="outline" onClick={() => setStruk(null)}>Tutup</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}`),

  heading("5.10 src/components/NavLink.tsx", HeadingLevel.HEADING_2),
  ...codeBlock("File: src/components/NavLink.tsx", `import { NavLink as RouterNavLink } from 'react-router-dom';
import type { NavLinkProps } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface Props extends NavLinkProps {
  activeClassName?: string;
}

export function NavLink({ className, activeClassName, ...props }: Props) {
  return (
    <RouterNavLink
      className={({ isActive }) => cn(className, isActive && activeClassName)}
      {...props}
    />
  );
}`),

  heading("5.11 src/components/DashboardLayout.tsx (Sidebar + Layout)", HeadingLevel.HEADING_2),
  ...codeBlock("File: src/components/DashboardLayout.tsx", `import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent,
  SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem,
  SidebarProvider, SidebarTrigger, useSidebar,
} from '@/components/ui/sidebar';
import { NavLink } from '@/components/NavLink';
import { Button } from '@/components/ui/button';
import {
  LayoutDashboard, Users, DollarSign, MapPin, Car, ClipboardList,
  FileText, LogOut, ParkingCircle, Activity
} from 'lucide-react';
import type { Role } from '@/types';

// Menu berdasarkan role - Array of Objects
const menuItems: Record<Role, { title: string; url: string; icon: any }[]> = {
  admin: [
    { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboard },
    { title: 'Kelola User', url: '/users', icon: Users },
    { title: 'Tarif Parkir', url: '/tarif', icon: DollarSign },
    { title: 'Area Parkir', url: '/area-parkir', icon: MapPin },
    { title: 'Kendaraan', url: '/kendaraan', icon: Car },
    { title: 'Log Aktivitas', url: '/log-aktivitas', icon: Activity },
  ],
  petugas: [
    { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboard },
    { title: 'Transaksi', url: '/transaksi', icon: ClipboardList },
  ],
  owner: [
    { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboard },
    { title: 'Laporan', url: '/laporan', icon: FileText },
  ],
};

function AppSidebarContent() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { state } = useSidebar();
  const collapsed = state === 'collapsed';

  if (!user) return null;
  const items = menuItems[user.role] || [];  // Array berdasarkan role

  return (
    <Sidebar collapsible="icon" className="border-r-0">
      <SidebarContent className="bg-sidebar">
        <div className="p-4 flex items-center gap-3">
          <ParkingCircle className="h-8 w-8 text-sidebar-primary shrink-0" />
          {!collapsed && (
            <div>
              <h2 className="text-base font-bold text-sidebar-primary-foreground">Parkir</h2>
              <p className="text-xs text-sidebar-foreground/60 capitalize">{user.role}</p>
            </div>
          )}
        </div>
        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/50 text-xs uppercase tracking-wider">
            Menu
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} end
                      className="text-sidebar-foreground hover:bg-sidebar-accent"
                      activeClassName="bg-sidebar-accent text-sidebar-primary font-medium">
                      <item.icon className="h-4 w-4 mr-2 shrink-0" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <div className="mt-auto p-3">
          <Button variant="ghost"
            className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-destructive"
            onClick={() => { logout(); navigate('/'); }}>
            <LogOut className="h-4 w-4 mr-2 shrink-0" />
            {!collapsed && 'Logout'}
          </Button>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebarContent />
        <div className="flex-1 flex flex-col min-h-screen">
          <header className="h-14 flex items-center border-b bg-card px-4 no-print">
            <SidebarTrigger className="mr-3" />
            <div className="flex-1" />
            <span className="text-sm text-muted-foreground">
              Halo, <span className="font-medium text-foreground">{user?.nama_lengkap}</span>
            </span>
          </header>
          <main className="flex-1 p-4 md:p-6 overflow-auto">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}`),

  heading("5.12 src/pages/UserManagement.tsx (CRUD User)", HeadingLevel.HEADING_2),
  ...codeBlock("File: src/pages/UserManagement.tsx", `import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { userApi } from '@/services/api';
import type { User, Role } from '@/types';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function UserManagement() {
  // State management - semua menggunakan useState
  const [users, setUsers] = useState<User[]>(userApi.getAll());   // Array<User>
  const [open, setOpen] = useState(false);                         // Boolean
  const [editing, setEditing] = useState<User | null>(null);       // Object atau null
  const [form, setForm] = useState({
    nama_lengkap: '', username: '', password: '',
    role: 'petugas' as Role, status_aktif: 1
  });

  const refresh = () => setUsers(userApi.getAll());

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

  const save = () => {
    if (editing) {
      const data: Partial<User> = { ...form };
      if (!form.password) delete data.password;  // Jangan update password jika kosong
      userApi.update(editing.id_user, data);
    } else {
      userApi.create(form as Omit<User, 'id_user'>);
    }
    refresh(); setOpen(false);
  };

  const remove = (id: number) => {
    if (confirm('Hapus user ini?')) { userApi.delete(id); refresh(); }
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
                  {/* map() = loop array untuk render setiap baris */}
                  {users.map(u => (
                    <tr key={u.id_user} className="border-b last:border-0 hover:bg-muted/20">
                      <td className="py-3 px-4 font-medium">{u.nama_lengkap}</td>
                      <td className="py-3 px-4">{u.username}</td>
                      <td className="py-3 px-4 capitalize">{u.role}</td>
                      <td className="py-3 px-4">
                        <span className={'px-2 py-0.5 rounded-full text-xs font-medium ' +
                          (u.status_aktif ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive')}>
                          {u.status_aktif ? 'Aktif' : 'Nonaktif'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right space-x-1">
                        <Button size="icon" variant="ghost" onClick={() => openEdit(u)}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button size="icon" variant="ghost" onClick={() => remove(u.id_user)}
                          className="text-destructive"><Trash2 className="h-4 w-4" /></Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Dialog = modal form */}
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent>
            <DialogHeader><DialogTitle>{editing ? 'Edit User' : 'Tambah User'}</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div><Label>Nama Lengkap</Label>
                <Input value={form.nama_lengkap} onChange={e => setForm({ ...form, nama_lengkap: e.target.value })} /></div>
              <div><Label>Username</Label>
                <Input value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} /></div>
              <div><Label>Password {editing ? '(kosongkan jika tidak diubah)' : ''}</Label>
                <Input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} /></div>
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
}`),

  heading("5.13 src/pages/TarifManagement.tsx (CRUD Tarif)", HeadingLevel.HEADING_2),
  ...codeBlock("File: src/pages/TarifManagement.tsx", `import { useState } from 'react';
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
  const [items, setItems] = useState<Tarif[]>(tarifApi.getAll());
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Tarif | null>(null);
  const [form, setForm] = useState({ jenis_kendaraan: 'motor' as Tarif['jenis_kendaraan'], tarif_per_jam: 0 });

  const refresh = () => setItems(tarifApi.getAll());
  const openNew = () => { setEditing(null); setForm({ jenis_kendaraan: 'motor', tarif_per_jam: 0 }); setOpen(true); };
  const openEdit = (t: Tarif) => { setEditing(t); setForm({ jenis_kendaraan: t.jenis_kendaraan, tarif_per_jam: t.tarif_per_jam }); setOpen(true); };

  const save = () => {
    if (editing) tarifApi.update(editing.id_tarif, form);
    else tarifApi.create(form);
    refresh(); setOpen(false);
  };
  const remove = (id: number) => { if (confirm('Hapus tarif?')) { tarifApi.delete(id); refresh(); } };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div><h1 className="text-2xl font-bold">Tarif Parkir</h1>
            <p className="text-muted-foreground text-sm">Kelola tarif per jenis kendaraan</p></div>
          <Button onClick={openNew}><Plus className="h-4 w-4 mr-2" />Tambah Tarif</Button>
        </div>
        <div className="dashboard-grid">
          {items.map(t => (
            <Card key={t.id_tarif} className="border-0 shadow-sm">
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-muted-foreground capitalize">{t.jenis_kendaraan}</p>
                    <p className="text-2xl font-bold mt-1">Rp {t.tarif_per_jam.toLocaleString('id-ID')}</p>
                    <p className="text-xs text-muted-foreground">per jam</p>
                  </div>
                  <div className="flex gap-1">
                    <Button size="icon" variant="ghost" onClick={() => openEdit(t)}>
                      <Pencil className="h-4 w-4" /></Button>
                    <Button size="icon" variant="ghost" className="text-destructive"
                      onClick={() => remove(t.id_tarif)}><Trash2 className="h-4 w-4" /></Button>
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
                <Select value={form.jenis_kendaraan}
                  onValueChange={v => setForm({ ...form, jenis_kendaraan: v as Tarif['jenis_kendaraan'] })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="motor">Motor</SelectItem>
                    <SelectItem value="mobil">Mobil</SelectItem>
                    <SelectItem value="lainnya">Lainnya</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div><Label>Tarif per Jam (Rp)</Label>
                <Input type="number" value={form.tarif_per_jam}
                  onChange={e => setForm({ ...form, tarif_per_jam: Number(e.target.value) })} /></div>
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
}`),

  heading("5.14 src/pages/AreaParkirManagement.tsx (CRUD Area)", HeadingLevel.HEADING_2),
  ...codeBlock("File: src/pages/AreaParkirManagement.tsx", `import { useState } from 'react';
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
  const [items, setItems] = useState<AreaParkir[]>(areaParkirApi.getAll());
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<AreaParkir | null>(null);
  const [form, setForm] = useState({ nama_area: '', kapasitas: 0, terisi: 0 });

  const refresh = () => setItems(areaParkirApi.getAll());
  const openNew = () => { setEditing(null); setForm({ nama_area: '', kapasitas: 0, terisi: 0 }); setOpen(true); };
  const openEdit = (a: AreaParkir) => { setEditing(a); setForm({ nama_area: a.nama_area, kapasitas: a.kapasitas, terisi: a.terisi }); setOpen(true); };

  const save = () => {
    if (editing) areaParkirApi.update(editing.id_area, form);
    else areaParkirApi.create(form);
    refresh(); setOpen(false);
  };
  const remove = (id: number) => { if (confirm('Hapus area?')) { areaParkirApi.delete(id); refresh(); } };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div><h1 className="text-2xl font-bold">Area Parkir</h1>
            <p className="text-muted-foreground text-sm">Kelola area dan kapasitas parkir</p></div>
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
                      <Button size="icon" variant="ghost" onClick={() => openEdit(a)}>
                        <Pencil className="h-4 w-4" /></Button>
                      <Button size="icon" variant="ghost" className="text-destructive"
                        onClick={() => remove(a.id_area)}><Trash2 className="h-4 w-4" /></Button>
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
              <div><Label>Nama Area</Label>
                <Input value={form.nama_area} onChange={e => setForm({ ...form, nama_area: e.target.value })} /></div>
              <div><Label>Kapasitas</Label>
                <Input type="number" value={form.kapasitas} onChange={e => setForm({ ...form, kapasitas: Number(e.target.value) })} /></div>
              <div><Label>Terisi</Label>
                <Input type="number" value={form.terisi} onChange={e => setForm({ ...form, terisi: Number(e.target.value) })} /></div>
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
}`),

  heading("5.15 src/pages/KendaraanManagement.tsx (CRUD Kendaraan)", HeadingLevel.HEADING_2),
  ...codeBlock("File: src/pages/KendaraanManagement.tsx", `import { useState } from 'react';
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
  const [items, setItems] = useState<Kendaraan[]>(kendaraanApi.getAll());
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Kendaraan | null>(null);
  const [form, setForm] = useState({ no_polisi: '', jenis_kendaraan: '', warna: '', pemilik: '' });

  const refresh = () => setItems(kendaraanApi.getAll());
  const openNew = () => { setEditing(null); setForm({ no_polisi: '', jenis_kendaraan: '', warna: '', pemilik: '' }); setOpen(true); };
  const openEdit = (k: Kendaraan) => { setEditing(k); setForm({ no_polisi: k.no_polisi, jenis_kendaraan: k.jenis_kendaraan, warna: k.warna, pemilik: k.pemilik }); setOpen(true); };

  const save = () => {
    if (editing) kendaraanApi.update(editing.id_kendaraan, form);
    else kendaraanApi.create(form);
    refresh(); setOpen(false);
  };
  const remove = (id: number) => { if (confirm('Hapus kendaraan?')) { kendaraanApi.delete(id); refresh(); } };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div><h1 className="text-2xl font-bold">Data Kendaraan</h1>
            <p className="text-muted-foreground text-sm">Kelola data kendaraan terdaftar</p></div>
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
                    <tr><td colSpan={5} className="text-center py-8 text-muted-foreground">
                      Belum ada data kendaraan</td></tr>
                  ) : items.map(k => (
                    <tr key={k.id_kendaraan} className="border-b last:border-0 hover:bg-muted/20">
                      <td className="py-3 px-4 font-medium">{k.no_polisi}</td>
                      <td className="py-3 px-4 capitalize">{k.jenis_kendaraan}</td>
                      <td className="py-3 px-4">{k.warna}</td>
                      <td className="py-3 px-4">{k.pemilik}</td>
                      <td className="py-3 px-4 text-right space-x-1">
                        <Button size="icon" variant="ghost" onClick={() => openEdit(k)}>
                          <Pencil className="h-4 w-4" /></Button>
                        <Button size="icon" variant="ghost" className="text-destructive"
                          onClick={() => remove(k.id_kendaraan)}><Trash2 className="h-4 w-4" /></Button>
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
              <div><Label>No. Polisi</Label>
                <Input value={form.no_polisi} onChange={e => setForm({ ...form, no_polisi: e.target.value })} placeholder="B 1234 ABC" /></div>
              <div><Label>Jenis Kendaraan</Label>
                <Input value={form.jenis_kendaraan} onChange={e => setForm({ ...form, jenis_kendaraan: e.target.value })} placeholder="motor / mobil" /></div>
              <div><Label>Warna</Label>
                <Input value={form.warna} onChange={e => setForm({ ...form, warna: e.target.value })} /></div>
              <div><Label>Pemilik</Label>
                <Input value={form.pemilik} onChange={e => setForm({ ...form, pemilik: e.target.value })} /></div>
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
}`),

  heading("5.16 src/pages/LaporanPage.tsx (Laporan Owner)", HeadingLevel.HEADING_2),
  ...codeBlock("File: src/pages/LaporanPage.tsx", `import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { transaksiApi, kendaraanApi } from '@/services/api';
import { FileText } from 'lucide-react';

export default function LaporanPage() {
  const [from, setFrom] = useState('');  // String tanggal
  const [to, setTo] = useState('');

  const allTrx = transaksiApi.getAll();  // Array<Transaksi>

  // filter() = saring array berdasarkan tanggal
  const filtered = allTrx.filter(t => {
    if (!from && !to) return true;
    const wm = new Date(t.waktu_masuk);
    if (from && wm < new Date(from)) return false;
    if (to && wm > new Date(to + 'T23:59:59')) return false;
    return true;
  });

  // reduce() = jumlahkan semua biaya_total
  const totalPendapatan = filtered.reduce((s, t) => s + t.biaya_total, 0);  // Decimal
  const totalKendaraan = filtered.length;  // Integer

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
              <div><Label>Dari Tanggal</Label>
                <Input type="date" value={from} onChange={e => setFrom(e.target.value)} /></div>
              <div><Label>Sampai Tanggal</Label>
                <Input type="date" value={to} onChange={e => setTo(e.target.value)} /></div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="border-0 shadow-sm">
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground">Total Kendaraan</p>
              <p className="text-3xl font-bold mt-1">{totalKendaraan}</p>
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
          <CardHeader><CardTitle className="text-lg flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" /> Detail Transaksi</CardTitle></CardHeader>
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
                  {filtered.length === 0 ? (
                    <tr><td colSpan={6} className="text-center py-8 text-muted-foreground">Tidak ada data</td></tr>
                  ) : filtered.reverse().map(t => {
                    const k = kendaraanApi.getById(t.id_kendaraan);
                    return (
                      <tr key={t.id_parkir} className="border-b last:border-0 hover:bg-muted/20">
                        <td className="py-3 px-4 font-medium">{k?.no_polisi || '-'}</td>
                        <td className="py-3 px-4">{new Date(t.waktu_masuk).toLocaleString('id-ID')}</td>
                        <td className="py-3 px-4">{t.waktu_keluar ? new Date(t.waktu_keluar).toLocaleString('id-ID') : '-'}</td>
                        <td className="py-3 px-4">{t.durasi_jam ? t.durasi_jam + ' jam' : '-'}</td>
                        <td className="py-3 px-4">
                          <span className={'px-2 py-0.5 rounded-full text-xs font-medium ' +
                            (t.status === 'masuk' ? 'bg-info/10 text-info' : 'bg-success/10 text-success')}>
                            {t.status === 'masuk' ? 'Parkir' : 'Selesai'}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          {t.biaya_total > 0 ? 'Rp ' + t.biaya_total.toLocaleString('id-ID') : '-'}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}`),

  heading("5.17 src/pages/LogAktivitas.tsx", HeadingLevel.HEADING_2),
  ...codeBlock("File: src/pages/LogAktivitas.tsx", `import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent } from '@/components/ui/card';
import { logApi, userApi } from '@/services/api';

export default function LogAktivitas() {
  const logs = logApi.getAll().reverse();       // Array dibalik (terbaru dulu)
  const users = userApi.getAll();               // Array<User>
  const getUser = (id: number) => users.find(u => u.id_user === id);  // find() cari 1 item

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
                    <tr><td colSpan={3} className="text-center py-8 text-muted-foreground">
                      Belum ada log</td></tr>
                  ) : logs.slice(0, 50).map(l => {
                    const u = getUser(l.id_user);
                    return (
                      <tr key={l.id_log} className="border-b last:border-0 hover:bg-muted/20">
                        <td className="py-3 px-4 text-muted-foreground">
                          {new Date(l.waktu).toLocaleString('id-ID')}</td>
                        <td className="py-3 px-4 font-medium">{u?.nama_lengkap || '-'}</td>
                        <td className="py-3 px-4">{l.aktivitas}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}`),

  heading("5.18 src/pages/NotFound.tsx", HeadingLevel.HEADING_2),
  ...codeBlock("File: src/pages/NotFound.tsx", `const NotFound = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">Halaman tidak ditemukan</p>
        <a href="/" className="text-primary underline hover:text-primary/90">
          Kembali ke Beranda
        </a>
      </div>
    </div>
  );
};
export default NotFound;`),

  heading("5.19 src/index.css (Styling & Warna)", HeadingLevel.HEADING_2),
  ...codeBlock("File: src/index.css", `@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

@layer base {
  :root {
    --background: 210 25% 97%;
    --foreground: 215 25% 15%;
    --card: 0 0% 100%;
    --card-foreground: 215 25% 15%;
    --popover: 0 0% 100%;
    --popover-foreground: 215 25% 15%;
    --primary: 212 80% 45%;
    --primary-foreground: 0 0% 100%;
    --secondary: 210 15% 93%;
    --secondary-foreground: 215 25% 25%;
    --muted: 210 15% 95%;
    --muted-foreground: 215 10% 50%;
    --accent: 212 70% 50%;
    --accent-foreground: 0 0% 100%;
    --destructive: 0 72% 51%;
    --destructive-foreground: 0 0% 100%;
    --border: 210 18% 87%;
    --input: 210 18% 87%;
    --ring: 212 80% 45%;
    --radius: 0.75rem;
    --sidebar-background: 215 25% 15%;
    --sidebar-foreground: 210 15% 85%;
    --sidebar-primary: 212 80% 55%;
    --sidebar-primary-foreground: 0 0% 100%;
    --sidebar-accent: 215 20% 22%;
    --sidebar-accent-foreground: 210 15% 90%;
    --sidebar-border: 215 20% 25%;
    --sidebar-ring: 212 80% 55%;
    --success: 142 70% 45%;
    --success-foreground: 0 0% 100%;
    --warning: 38 92% 50%;
    --warning-foreground: 0 0% 100%;
    --info: 212 80% 55%;
    --info-foreground: 0 0% 100%;
  }
}

@layer base {
  * { @apply border-border; }
  body {
    @apply bg-background text-foreground font-sans antialiased;
    font-family: 'Inter', sans-serif;
  }
}

@layer utilities {
  .dashboard-grid {
    @apply grid gap-6;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  }
}

@media print {
  .no-print { display: none !important; }
}`),

  heading("5.20 src/lib/utils.ts", HeadingLevel.HEADING_2),
  ...codeBlock("File: src/lib/utils.ts", `import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Fungsi untuk menggabungkan class CSS
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}`),

  new Paragraph({ children: [new PageBreak()] }),
);

// ===== BAB 6: PACKAGE & MODULE =====
children.push(
  heading("BAB 6 - PACKAGE & MODULE YANG HARUS DIINSTALL"),
  heading("6.1 Inisialisasi Project React", HeadingLevel.HEADING_2),
  ...codeBlock("Terminal (CMD):", `cd C:\\xampp\\htdocs
npm create vite@latest parkir-frontend -- --template react-ts
cd parkir-frontend
npm install`),

  heading("6.2 Install Semua Dependencies", HeadingLevel.HEADING_2),
  para("Jalankan perintah ini SATU PER SATU di terminal:"),
  ...codeBlock("Terminal - Install dependencies utama:", `npm install react-router-dom
npm install @tanstack/react-query
npm install lucide-react
npm install sonner
npm install recharts
npm install date-fns
npm install zod
npm install react-hook-form @hookform/resolvers
npm install class-variance-authority clsx tailwind-merge
npm install tailwindcss-animate`),

  ...codeBlock("Terminal - Install shadcn/ui components:", `npx shadcn-ui@latest init
npx shadcn-ui@latest add button card input label dialog select
npx shadcn-ui@latest add toast tooltip progress separator
npx shadcn-ui@latest add sidebar accordion tabs`),

  heading("6.3 Daftar Lengkap Package", HeadingLevel.HEADING_2),
  makeTable(
    ["Package", "Versi", "Fungsi"],
    [
      ["react", "^18.3.1", "Library utama UI"],
      ["react-dom", "^18.3.1", "Render React ke browser"],
      ["react-router-dom", "^6.30.1", "Navigasi halaman (routing)"],
      ["@tanstack/react-query", "^5.83.0", "State management server"],
      ["lucide-react", "^0.462.0", "Icon library"],
      ["tailwindcss", "^3.4.17", "CSS framework utility-first"],
      ["typescript", "^5.8.3", "Bahasa pemrograman (superset JS)"],
      ["vite", "^5.4.19", "Build tool & dev server"],
      ["sonner", "^1.7.4", "Toast notification"],
      ["class-variance-authority", "^0.7.1", "Variant styling"],
      ["clsx", "^2.1.1", "Conditional CSS classes"],
      ["tailwind-merge", "^2.6.0", "Merge Tailwind classes"],
      ["date-fns", "^3.6.0", "Format tanggal"],
      ["zod", "^3.25.76", "Validasi data"],
    ],
    [3000, 1600, 4400]
  ),

  heading("6.4 Dev Dependencies", HeadingLevel.HEADING_2),
  makeTable(
    ["Package", "Fungsi"],
    [
      ["@vitejs/plugin-react-swc", "Plugin React untuk Vite (SWC compiler)"],
      ["autoprefixer", "Auto prefix CSS untuk browser lama"],
      ["postcss", "CSS processor"],
      ["tailwindcss", "CSS framework"],
      ["typescript", "Compiler TypeScript ke JavaScript"],
    ],
    [4000, 5000]
  ),
  new Paragraph({ children: [new PageBreak()] }),
);

// ===== BAB 7: URUTAN TERMINAL COMMAND =====
children.push(
  heading("BAB 7 - URUTAN TERMINAL COMMAND (STEP BY STEP)"),
  para("Ikuti urutan ini dari awal sampai aplikasi berjalan:"),

  heading("LANGKAH 1: Siapkan Database", HeadingLevel.HEADING_2),
  numberedItem("Buka XAMPP Control Panel"),
  numberedItem("Start Apache dan MySQL"),
  numberedItem("Buka browser: localhost/phpmyadmin"),
  numberedItem("Klik 'New' di sidebar kiri"),
  numberedItem("Ketik nama database: db_parkir"),
  numberedItem("Klik 'Create'"),
  numberedItem("Klik tab 'SQL'"),
  numberedItem("Copy-paste semua SQL dari BAB 3"),
  numberedItem("Klik 'Go' untuk eksekusi"),
  para(""),

  heading("LANGKAH 2: Buat Backend PHP", HeadingLevel.HEADING_2),
  ...codeBlock("Terminal:", `cd C:\\xampp\\htdocs
mkdir backend
mkdir backend\\config
mkdir backend\\auth
mkdir backend\\user
mkdir backend\\tarif
mkdir backend\\area_parkir
mkdir backend\\kendaraan
mkdir backend\\transaksi
mkdir backend\\laporan
mkdir backend\\log_aktivitas`),
  para("Kemudian buat semua file PHP sesuai BAB 4 menggunakan VS Code."),
  para(""),

  heading("LANGKAH 3: Test Backend PHP", HeadingLevel.HEADING_2),
  ...codeBlock("Test di browser:", `http://localhost/backend/user/index.php
# Harus muncul JSON: {"status":"success","data":[...]}

http://localhost/backend/tarif/index.php
# Harus muncul JSON: {"status":"success","data":[...]}`),
  para(""),

  heading("LANGKAH 4: Buat Frontend React", HeadingLevel.HEADING_2),
  ...codeBlock("Terminal:", `cd C:\\xampp\\htdocs
npm create vite@latest parkir-frontend -- --template react-ts
cd parkir-frontend
npm install

# Install semua dependencies (lihat BAB 6)
npm install react-router-dom @tanstack/react-query lucide-react sonner
npm install class-variance-authority clsx tailwind-merge tailwindcss-animate
npm install date-fns zod react-hook-form @hookform/resolvers`),
  para(""),

  heading("LANGKAH 5: Setup Tailwind CSS", HeadingLevel.HEADING_2),
  ...codeBlock("Terminal:", "npx tailwindcss init -p"),
  para("Edit file tailwind.config.ts dan postcss.config.js sesuai project."),
  para(""),

  heading("LANGKAH 6: Tulis Semua File React", HeadingLevel.HEADING_2),
  para("Ketik semua file dari BAB 5 menggunakan VS Code. Urutan pengetikan:"),
  numberedItem("src/types/index.ts (tipe data)"),
  numberedItem("src/services/api.ts (koneksi ke backend)"),
  numberedItem("src/contexts/AuthContext.tsx (auth global)"),
  numberedItem("src/components/NavLink.tsx"),
  numberedItem("src/components/DashboardLayout.tsx (layout sidebar)"),
  numberedItem("src/pages/Login.tsx"),
  numberedItem("src/pages/Dashboard.tsx"),
  numberedItem("src/pages/UserManagement.tsx"),
  numberedItem("src/pages/TarifManagement.tsx"),
  numberedItem("src/pages/AreaParkirManagement.tsx"),
  numberedItem("src/pages/KendaraanManagement.tsx"),
  numberedItem("src/pages/TransaksiPage.tsx"),
  numberedItem("src/pages/LaporanPage.tsx"),
  numberedItem("src/pages/LogAktivitas.tsx"),
  numberedItem("src/App.tsx (routing)"),
  numberedItem("src/index.css (styling)"),
  para(""),

  heading("LANGKAH 7: Jalankan Aplikasi", HeadingLevel.HEADING_2),
  ...codeBlock("Terminal:", `cd C:\\xampp\\htdocs\\parkir-frontend
npm run dev

# Output:
#   VITE v5.x.x  ready in xxx ms
#   ➜  Local:   http://localhost:5173/`),
  para("Buka browser: http://localhost:5173"),
  para("Login dengan: admin / admin123"),
  new Paragraph({ children: [new PageBreak()] }),
);

// ===== BAB 8: PROSES TESTING =====
children.push(
  heading("BAB 8 - PROSES TESTING STEP-BY-STEP"),
  
  heading("8.1 Testing Login (Semua Role)", HeadingLevel.HEADING_2),
  makeTable(
    ["No", "Langkah", "Input", "Hasil yang Diharapkan"],
    [
      ["1", "Buka halaman login", "http://localhost:5173", "Form login tampil"],
      ["2", "Login Admin", "admin / admin123", "Redirect ke Dashboard, menu CRUD muncul"],
      ["3", "Logout", "Klik tombol Logout", "Kembali ke halaman login"],
      ["4", "Login Petugas", "petugas / petugas123", "Dashboard + menu Transaksi"],
      ["5", "Login Owner", "owner / owner123", "Dashboard + menu Laporan"],
      ["6", "Login salah", "admin / salah123", "Muncul pesan error merah"],
    ],
    [600, 2200, 2800, 3400]
  ),

  heading("8.2 Testing CRUD User (Admin)", HeadingLevel.HEADING_2),
  makeTable(
    ["No", "Langkah", "Input", "Hasil"],
    [
      ["1", "Klik menu Kelola User", "-", "Tabel user tampil"],
      ["2", "Klik Tambah User", "Isi form lengkap", "User baru muncul di tabel"],
      ["3", "Klik icon Edit", "Ubah nama/role", "Data berubah di tabel"],
      ["4", "Klik icon Hapus", "Konfirmasi hapus", "User hilang dari tabel"],
    ],
    [600, 2500, 2800, 3100]
  ),

  heading("8.3 Testing CRUD Tarif (Admin)", HeadingLevel.HEADING_2),
  makeTable(
    ["No", "Langkah", "Input", "Hasil"],
    [
      ["1", "Klik menu Tarif Parkir", "-", "Card tarif tampil"],
      ["2", "Klik Tambah Tarif", "motor / 2000", "Card baru muncul"],
      ["3", "Edit tarif", "Ubah ke 3000", "Harga berubah"],
      ["4", "Hapus tarif", "Konfirmasi", "Card hilang"],
    ],
    [600, 2500, 2800, 3100]
  ),

  heading("8.4 Testing Transaksi (Petugas)", HeadingLevel.HEADING_2),
  makeTable(
    ["No", "Langkah", "Input", "Hasil"],
    [
      ["1", "Login sebagai petugas", "petugas / petugas123", "Dashboard petugas"],
      ["2", "Klik menu Transaksi", "-", "Form masuk + tabel"],
      ["3", "Isi form kendaraan masuk", "B 1234 ABC, motor, Hitam, Area A", "Kendaraan muncul di tabel parkir"],
      ["4", "Klik tombol Keluar", "Pada baris kendaraan", "Struk muncul dengan biaya"],
      ["5", "Klik Cetak", "-", "Dialog print browser muncul"],
      ["6", "Klik Tutup", "-", "Struk hilang"],
    ],
    [600, 2500, 3200, 2700]
  ),

  heading("8.5 Testing Laporan (Owner)", HeadingLevel.HEADING_2),
  makeTable(
    ["No", "Langkah", "Input", "Hasil"],
    [
      ["1", "Login sebagai owner", "owner / owner123", "Dashboard owner"],
      ["2", "Klik menu Laporan", "-", "Form filter tanggal + tabel"],
      ["3", "Pilih tanggal", "Dari: hari ini, Sampai: hari ini", "Data terfilter"],
      ["4", "Cek total", "-", "Total kendaraan & pendapatan tampil"],
    ],
    [600, 2500, 3200, 2700]
  ),

  heading("8.6 Testing Responsive (Mobile/Tablet/Desktop)", HeadingLevel.HEADING_2),
  makeTable(
    ["Ukuran", "Pixel", "Cara Test", "Yang Dicek"],
    [
      ["Mobile", "320px - 639px", "F12 > Toggle Device > iPhone", "Sidebar jadi hamburger, tabel scroll horizontal"],
      ["Tablet", "640px - 1023px", "F12 > Toggle Device > iPad", "Grid 2 kolom, sidebar auto collapse"],
      ["Laptop", "1024px - 1279px", "Resize browser window", "Sidebar visible, grid 3 kolom"],
      ["Desktop", "1280px+", "Full screen", "Layout penuh, semua fitur visible"],
    ],
    [1200, 1800, 2800, 3200]
  ),
  new Paragraph({ children: [new PageBreak()] }),
);

// ===== BAB 9: TIPE DATA =====
children.push(
  heading("BAB 9 - TIPE DATA: STRING, DECIMAL, ARRAY, INTEGER"),
  para("Penjelasan semua tipe data yang digunakan dalam project:"),

  heading("9.1 String (Teks)", HeadingLevel.HEADING_2),
  para("String adalah tipe data untuk menyimpan teks/karakter."),
  makeTable(
    ["Lokasi", "Contoh Variabel", "Contoh Nilai"],
    [
      ["MySQL", "VARCHAR(50) nama_lengkap", "'Administrator'"],
      ["MySQL", "ENUM('admin','petugas','owner')", "'admin'"],
      ["PHP", "$username = $data['username']", "'admin'"],
      ["PHP", "$conn->real_escape_string()", "Escape karakter berbahaya"],
      ["TypeScript", "username: string", "'admin'"],
      ["TypeScript", "role: Role", "'admin' | 'petugas' | 'owner'"],
      ["React", "useState('')", "String kosong sebagai initial"],
      ["JSON", '{"username": "admin"}', "String dalam JSON"],
    ],
    [1800, 3500, 3700]
  ),

  heading("9.2 Integer (Bilangan Bulat)", HeadingLevel.HEADING_2),
  makeTable(
    ["Lokasi", "Contoh", "Keterangan"],
    [
      ["MySQL", "INT AUTO_INCREMENT", "ID otomatis naik"],
      ["MySQL", "TINYINT(1)", "Boolean (0 atau 1)"],
      ["PHP", "(int)$data['id_user']", "Casting ke integer"],
      ["PHP", "$conn->insert_id", "ID terakhir yang diinsert"],
      ["TypeScript", "id_user: number", "Tipe angka"],
      ["React", "useState(0)", "Integer sebagai initial"],
    ],
    [1800, 3500, 3700]
  ),

  heading("9.3 Decimal (Bilangan Desimal)", HeadingLevel.HEADING_2),
  makeTable(
    ["Lokasi", "Contoh", "Keterangan"],
    [
      ["MySQL", "DECIMAL(10,0)", "Angka max 10 digit, 0 desimal"],
      ["MySQL", "tarif_per_jam DECIMAL(10,0)", "Menyimpan harga: 2000, 5000"],
      ["MySQL", "biaya_total DECIMAL(10,0)", "Total biaya parkir"],
      ["PHP", "(int)$row['biaya_total']", "Konversi decimal ke integer"],
      ["TypeScript", "biaya_total: number", "Number = integer + decimal"],
      ["React", "toLocaleString('id-ID')", "Format: 5.000 (titik ribuan)"],
    ],
    [1800, 3500, 3700]
  ),

  heading("9.4 Array (Kumpulan Data)", HeadingLevel.HEADING_2),
  makeTable(
    ["Lokasi", "Contoh", "Keterangan"],
    [
      ["PHP", "$data = []", "Array kosong"],
      ["PHP", "$data[] = $row", "Push item ke array"],
      ["PHP", "json_encode($data)", "Array -> JSON String"],
      ["PHP", "fetch_assoc()", "Ambil 1 row sebagai array assoc"],
      ["TypeScript", "User[]", "Array of User objects"],
      ["TypeScript", "Transaksi[]", "Array of Transaksi objects"],
      ["React", "useState<User[]>([])", "State berupa array"],
      ["React", "array.map()", "Loop array untuk render"],
      ["React", "array.filter()", "Saring array berdasarkan kondisi"],
      ["React", "array.reduce()", "Jumlahkan nilai dalam array"],
      ["JSON", '[{"id":1},{"id":2}]', "Array of objects dalam JSON"],
    ],
    [1800, 3500, 3700]
  ),
  new Paragraph({ children: [new PageBreak()] }),
);

// ===== BAB 10: MENGATASI ERROR =====
children.push(
  heading("BAB 10 - MENGATASI ERROR SAAT TESTING"),
  para("Daftar error yang sering muncul dan cara mengatasinya:"),

  heading("10.1 Error Database", HeadingLevel.HEADING_2),
  makeTable(
    ["Error", "Penyebab", "Solusi"],
    [
      ["Connection refused", "MySQL belum start", "Buka XAMPP, klik Start MySQL"],
      ["Unknown database", "Database belum dibuat", "Buat database db_parkir di phpMyAdmin"],
      ["Table doesn't exist", "Tabel belum dibuat", "Jalankan SQL CREATE TABLE di phpMyAdmin"],
      ["Duplicate entry", "Data sudah ada", "Cek apakah username sudah terdaftar"],
      ["Foreign key constraint", "Referensi tidak ada", "Insert data parent dulu (user, tarif)"],
    ],
    [2400, 2500, 4100]
  ),

  heading("10.2 Error PHP Backend", HeadingLevel.HEADING_2),
  makeTable(
    ["Error", "Penyebab", "Solusi"],
    [
      ["404 Not Found", "File PHP tidak ada", "Cek path file di folder backend/"],
      ["500 Internal Server", "Syntax error PHP", "Cek error di C:\\xampp\\apache\\logs\\error.log"],
      ["CORS error", "Header CORS tidak ada", "Pastikan cors.php di-require di semua file"],
      ["json_decode null", "Body request kosong", "Pastikan frontend kirim Content-Type: application/json"],
      ["Undefined index", "Key tidak ada di array", "Gunakan isset() sebelum akses array"],
    ],
    [2400, 2500, 4100]
  ),

  heading("10.3 Error Frontend React", HeadingLevel.HEADING_2),
  makeTable(
    ["Error", "Penyebab", "Solusi"],
    [
      ["Module not found", "Package belum diinstall", "npm install [nama-package]"],
      ["Cannot find module '@/...'", "Path alias salah", "Cek tsconfig.json dan vite.config.ts"],
      ["useAuth must be used within AuthProvider", "Provider belum dibungkus", "Pastikan AuthProvider ada di App.tsx"],
      ["Objects are not valid as React child", "Render object langsung", "Gunakan .map() atau akses property"],
      ["TypeError: x is not a function", "Import salah", "Cek nama export dan import match"],
      ["Blank page / white screen", "Error di console", "Buka F12 > Console, cek error merah"],
    ],
    [2400, 2500, 4100]
  ),

  heading("10.4 Jika Pemantau Mengacak Kode", HeadingLevel.HEADING_2),
  para("Jika pemantau sengaja mengacak/mengubah kode untuk testing, berikut cara mengatasinya:"),
  numberedItem("Buka browser > F12 > tab Console > lihat error merah"),
  numberedItem("Baca pesan error: biasanya ada nama file dan nomor baris"),
  numberedItem("Buka file yang error di VS Code"),
  numberedItem("Cek bagian yang diacak: typo, tanda kutip hilang, kurung tidak ditutup"),
  numberedItem("Perbaiki dan save, React otomatis reload (Hot Module Replacement)"),
  para(""),
  boldPara("Contoh error yang sering dibuat pemantau:"),
  makeTable(
    ["Yang Diacak", "Error yang Muncul", "Cara Perbaiki"],
    [
      ["Hapus tanda ) di akhir function", "Unexpected token", "Tambahkan ) yang hilang"],
      ["Ubah nama variabel", "xxx is not defined", "Kembalikan nama variabel asli"],
      ["Hapus import", "xxx is not defined", "Tambahkan import yang hilang"],
      ["Ubah URL backend", "fetch error / CORS", "Kembalikan URL ke localhost/backend"],
      ["Hapus return di component", "Nothing was returned", "Tambahkan return (JSX)"],
      ["Typo di SQL query", "SQL syntax error", "Cek query di phpMyAdmin dulu"],
    ],
    [2600, 2600, 3800]
  ),
  new Paragraph({ children: [new PageBreak()] }),
);

// ===== BAB 11: ALUR SCRIPT =====
children.push(
  heading("BAB 11 - ALUR SCRIPT & DATA FLOW"),

  heading("11.1 Alur Login", HeadingLevel.HEADING_2),
  numberedItem("User ketik username & password di form Login.tsx"),
  numberedItem("handleSubmit() dipanggil saat form di-submit"),
  numberedItem("login() di AuthContext.tsx dipanggil"),
  numberedItem("authApi.login() mengirim POST ke backend/auth/login.php"),
  numberedItem("PHP query: SELECT * FROM tb_user WHERE username='...' LIMIT 1"),
  numberedItem("Jika cocok: return JSON data user, simpan ke localStorage"),
  numberedItem("Jika gagal: return error message, tampilkan di form"),
  numberedItem("navigate('/dashboard') redirect ke halaman dashboard"),
  para(""),

  heading("11.2 Alur Kendaraan Masuk", HeadingLevel.HEADING_2),
  numberedItem("Petugas isi form: No Polisi, Jenis, Warna, Pemilik, Area"),
  numberedItem("handleMasuk() dipanggil saat klik 'Catat Masuk'"),
  numberedItem("masukParkir() mengirim POST ke backend/transaksi/masuk.php"),
  numberedItem("PHP cek: apakah kendaraan sudah terdaftar di tb_kendaraan?"),
  numberedItem("Jika belum: INSERT INTO tb_kendaraan (data kendaraan baru)"),
  numberedItem("PHP ambil tarif: SELECT id_tarif FROM tb_tarif WHERE jenis='motor'"),
  numberedItem("INSERT INTO tb_transaksi (waktu_masuk = NOW(), status = 'masuk')"),
  numberedItem("UPDATE tb_area_parkir SET terisi = terisi + 1"),
  numberedItem("INSERT INTO tb_log_aktivitas (catat log masuk)"),
  numberedItem("Return JSON success, frontend refresh tabel"),
  para(""),

  heading("11.3 Alur Kendaraan Keluar + Struk", HeadingLevel.HEADING_2),
  numberedItem("Petugas klik tombol 'Keluar' pada baris kendaraan"),
  numberedItem("handleKeluar(id_parkir) dipanggil"),
  numberedItem("keluarParkir() mengirim POST ke backend/transaksi/keluar.php"),
  numberedItem("PHP SELECT transaksi + tarif (JOIN tb_tarif)"),
  numberedItem("Hitung durasi: CEIL(TIMESTAMPDIFF(SECOND, masuk, NOW()) / 3600)"),
  numberedItem("Hitung biaya: durasi_jam * tarif_per_jam"),
  numberedItem("UPDATE tb_transaksi SET waktu_keluar, durasi_jam, biaya_total, status='keluar'"),
  numberedItem("UPDATE tb_area_parkir SET terisi = terisi - 1"),
  numberedItem("Return data lengkap untuk struk"),
  numberedItem("Frontend setStruk() menampilkan modal struk"),
  numberedItem("cetakStruk() memanggil window.print() untuk cetak"),
  para(""),

  heading("11.4 Alur CRUD (Create/Read/Update/Delete)", HeadingLevel.HEADING_2),
  boldPara("CREATE (Tambah):"),
  numberedItem("Klik tombol 'Tambah' > Dialog form muncul"),
  numberedItem("Isi form > Klik 'Simpan'"),
  numberedItem("save() mengirim POST ke backend/[module]/index.php"),
  numberedItem("PHP: INSERT INTO [tabel] VALUES (...)"),
  numberedItem("refresh() mengambil data terbaru"),
  para(""),
  boldPara("READ (Baca):"),
  numberedItem("Halaman dibuka > useEffect / useState memanggil getAll()"),
  numberedItem("getAll() mengirim GET ke backend/[module]/index.php"),
  numberedItem("PHP: SELECT * FROM [tabel]"),
  numberedItem("Data ditampilkan menggunakan map() di tabel/card"),
  para(""),
  boldPara("UPDATE (Edit):"),
  numberedItem("Klik icon Edit > openEdit() mengisi form dengan data lama"),
  numberedItem("Ubah data > Klik 'Simpan'"),
  numberedItem("save() mengirim PUT ke backend/[module]/update.php"),
  numberedItem("PHP: UPDATE [tabel] SET ... WHERE id = ..."),
  numberedItem("refresh() mengambil data terbaru"),
  para(""),
  boldPara("DELETE (Hapus):"),
  numberedItem("Klik icon Hapus > confirm() muncul dialog konfirmasi"),
  numberedItem("Jika OK: remove() mengirim DELETE ke backend/[module]/delete.php"),
  numberedItem("PHP: DELETE FROM [tabel] WHERE id = ..."),
  numberedItem("refresh() mengambil data terbaru"),
  new Paragraph({ children: [new PageBreak()] }),
);

// ===== BAB 12: FLOWCHART =====
children.push(
  heading("BAB 12 - FLOWCHART LENGKAP"),

  heading("12.1 Flowchart Login", HeadingLevel.HEADING_2),
  ...code(`[Start]
   |
   v
Input Username & Password
   |
   v
Kirim POST ke /auth/login.php
   |
   v
PHP: SELECT FROM tb_user WHERE username=? LIMIT 1
   |
   v
[User ditemukan?]
   |           |
  TIDAK        YA
   |           |
   v           v
[Password cocok?]    Tampilkan Error
   |           |     "Username tidak ditemukan"
  TIDAK        YA
   |           |
   v           v
Tampilkan     Simpan user ke localStorage
Error         INSERT INTO tb_log_aktivitas
"Password     |
salah"        v
              Cek role user
              |
    +---------+---------+
    |         |         |
  admin    petugas    owner
    |         |         |
    v         v         v
  Menu      Menu      Menu
  CRUD    Transaksi  Laporan
    |         |         |
    +----+----+---------+
         |
         v
     Dashboard
         |
         v
      [End]`),
  para(""),

  heading("12.2 Flowchart Transaksi Parkir", HeadingLevel.HEADING_2),
  ...code(`[Start]
   |
   v
Input: No Polisi, Jenis, Warna, Pemilik, Area
   |
   v
[Kendaraan sudah terdaftar?]
   |           |
  TIDAK        YA
   |           |
   v           v
INSERT INTO   Ambil id_kendaraan
tb_kendaraan  yang sudah ada
   |           |
   +-----+-----+
         |
         v
SELECT tarif FROM tb_tarif WHERE jenis=?
         |
         v
INSERT INTO tb_transaksi
(waktu_masuk=NOW(), status='masuk')
         |
         v
UPDATE tb_area_parkir SET terisi+1
         |
         v
INSERT INTO tb_log_aktivitas
         |
         v
Tampilkan di tabel "Kendaraan Parkir"
         |
         v
[Kendaraan keluar?]
   |           |
  TIDAK        YA
   |           |
   v           v
Tunggu...  Hitung durasi:
           CEIL(selisih_detik / 3600)
              |
              v
           Hitung biaya:
           durasi * tarif_per_jam
              |
              v
           UPDATE tb_transaksi
           (status='keluar', biaya_total)
              |
              v
           UPDATE tb_area_parkir terisi-1
              |
              v
           Tampilkan STRUK PARKIR
              |
              v
           [Cetak?] -> window.print()
              |
              v
           [End]`),
  new Paragraph({ children: [new PageBreak()] }),
);

// ===== BAB 13: PANDUAN PRESENTASI =====
children.push(
  heading("BAB 13 - PANDUAN PRESENTASI UKK"),

  heading("13.1 Pembukaan (2 menit)", HeadingLevel.HEADING_2),
  para('"Assalamualaikum / Selamat pagi. Perkenalkan saya [NAMA], dari kelas [KELAS]. Hari ini saya akan mempresentasikan aplikasi Parkir, yaitu Sistem Manajemen Parkir berbasis web yang saya buat menggunakan React sebagai frontend dan PHP Native sebagai backend, dengan database MySQL."', { italics: true }),
  para(""),

  heading("13.2 Demo Aplikasi (10 menit)", HeadingLevel.HEADING_2),
  boldPara("A. Tunjukkan Login:"),
  para('"Pertama, saya akan login menggunakan akun admin dengan username admin dan password admin123. Sistem akan memvalidasi ke database tb_user menggunakan query SELECT dengan WHERE clause."', { italics: true }),
  para(""),
  boldPara("B. Tunjukkan CRUD:"),
  para('"Di menu Kelola User, admin bisa menambah, mengedit, dan menghapus data user. Data disimpan di tabel tb_user MySQL. Saya menggunakan fetch API untuk komunikasi antara React dan PHP."', { italics: true }),
  para(""),
  boldPara("C. Tunjukkan Transaksi:"),
  para('"Sekarang saya login sebagai petugas. Di menu Transaksi, petugas bisa menginput kendaraan masuk. Saya isi No Polisi B 1234 ABC, jenis motor, warna hitam, pilih Area A. Sistem akan menyimpan waktu masuk otomatis menggunakan NOW() di MySQL."', { italics: true }),
  para(""),
  para('"Saat kendaraan keluar, sistem menghitung durasi menggunakan TIMESTAMPDIFF lalu dikalikan tarif per jam dari tabel tb_tarif. Hasilnya ditampilkan di struk yang bisa dicetak."', { italics: true }),
  para(""),
  boldPara("D. Tunjukkan Laporan:"),
  para('"Terakhir, login sebagai owner untuk melihat laporan. Owner bisa filter transaksi berdasarkan tanggal dan melihat total pendapatan."', { italics: true }),
  para(""),

  heading("13.3 Penjelasan Teknis (5 menit)", HeadingLevel.HEADING_2),
  para('"Untuk tech stack, saya menggunakan:"', { italics: true }),
  bullet("React 18 dengan Vite 5 sebagai build tool untuk frontend"),
  bullet("TypeScript untuk type safety dan mencegah error"),
  bullet("Tailwind CSS untuk styling responsive"),
  bullet("PHP Native untuk REST API backend"),
  bullet("MySQL untuk database, diakses melalui MySQLi"),
  bullet("Fetch API untuk komunikasi frontend-backend"),
  para(""),
  para('"Aplikasi ini responsive di semua ukuran layar: mobile 320px, tablet 640px, laptop 1024px, dan desktop 1280px. Saya menggunakan grid layout Tailwind CSS yang otomatis menyesuaikan."', { italics: true }),
  para(""),

  heading("13.4 Jawaban Pertanyaan Umum", HeadingLevel.HEADING_2),
  makeTable(
    ["Pertanyaan", "Jawaban"],
    [
      ["Apa itu React?", "Library JavaScript untuk membangun UI yang interaktif dan component-based"],
      ["Apa bedanya React dan PHP?", "React di browser (frontend), PHP di server (backend). Komunikasi via REST API"],
      ["Apa itu TypeScript?", "Superset JavaScript yang menambahkan tipe data (string, number, dll) untuk mencegah bug"],
      ["Apa itu fetch API?", "Method JavaScript bawaan browser untuk mengirim HTTP request ke server"],
      ["Apa itu REST API?", "Arsitektur untuk komunikasi client-server menggunakan HTTP method: GET, POST, PUT, DELETE"],
      ["Bagaimana hitung biaya?", "durasi = CEIL(selisih_detik / 3600), biaya = durasi x tarif_per_jam"],
      ["Apa itu useState?", "Hook React untuk menyimpan data yang bisa berubah (state management)"],
      ["Apa itu CORS?", "Cross-Origin Resource Sharing, header agar frontend beda port bisa akses backend"],
      ["Apa itu localStorage?", "Penyimpanan data di browser yang tetap ada meski browser ditutup"],
      ["Kenapa pakai Tailwind?", "CSS framework utility-first yang mempercepat styling tanpa menulis CSS custom"],
    ],
    [3000, 6000]
  ),

  heading("13.5 Penutup", HeadingLevel.HEADING_2),
  para('"Demikian presentasi dari saya. Aplikasi Parkir ini sudah mencakup semua fitur yang diminta: login multi-role, CRUD data, transaksi parkir dengan perhitungan otomatis, cetak struk, dan laporan. Terima kasih atas perhatiannya."', { italics: true }),
);

// ========== BUILD DOCUMENT ==========
const doc = new Document({
  numbering: {
    config: [
      { reference: "bullets", levels: [{ level: 0, format: LevelFormat.BULLET, text: "\u2022", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      { reference: "numbers", levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
    ],
  },
  styles: {
    default: { document: { run: { font: "Arial", size: 24 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true, run: { size: 32, bold: true, font: "Arial", color: "1565C0" }, paragraph: { spacing: { before: 360, after: 200 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true, run: { size: 26, bold: true, font: "Arial", color: "1976D2" }, paragraph: { spacing: { before: 240, after: 120 }, outlineLevel: 1 } },
    ],
  },
  sections: [{
    properties: {
      page: {
        size: { width: 11906, height: 16838 },
        margin: { top: 1134, right: 1134, bottom: 1134, left: 1417 },
      },
    },
    headers: {
      default: new Header({
        children: [new Paragraph({
          alignment: AlignmentType.RIGHT,
          children: [new TextRun({ text: "Dokumentasi Parkir - UKK RPL", size: 18, color: "999999", italics: true })],
        })],
      }),
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: "Halaman ", size: 18, color: "999999" }), new TextRun({ children: [PageNumber.CURRENT], size: 18, color: "999999" })],
        })],
      }),
    },
    children,
  }],
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("/mnt/documents/Dokumentasi_Parkir_UKK_v3.docx", buffer);
  console.log("DONE - File saved to /mnt/documents/Dokumentasi_Parkir_UKK_v3.docx");
});
