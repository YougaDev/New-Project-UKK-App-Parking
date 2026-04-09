<?php
require_once 'cors.php';
require_once 'koneksi.php';

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        $sql = "SELECT t.*, k.no_polisi, k.jenis_kendaraan, k.warna, k.pemilik,
                       tr.tarif_per_jam, a.nama_area
                FROM tb_transaksi t
                LEFT JOIN tb_kendaraan k ON t.id_kendaraan = k.id_kendaraan
                LEFT JOIN tb_tarif tr ON t.id_tarif = tr.id_tarif
                LEFT JOIN tb_area_parkir a ON t.id_area = a.id_area
                ORDER BY t.id_parkir DESC";
        $result = $conn->query($sql);
        $data = [];
        while ($row = $result->fetch_assoc()) $data[] = $row;
        echo json_encode($data);
        break;

    case 'POST':
        $d = json_decode(file_get_contents("php://input"), true);
        $action = $d['action'] ?? 'masuk';

        if ($action === 'masuk') {
            // Cek atau buat kendaraan
            $nopol = $conn->real_escape_string($d['no_polisi']);
            $cek = $conn->query("SELECT id_kendaraan FROM tb_kendaraan WHERE no_polisi='$nopol'");
            if ($cek->num_rows > 0) {
                $id_kendaraan = $cek->fetch_assoc()['id_kendaraan'];
            } else {
                $stmt = $conn->prepare("INSERT INTO tb_kendaraan (no_polisi, jenis_kendaraan, warna, pemilik) VALUES (?, ?, ?, ?)");
                $stmt->bind_param("ssss", $d['no_polisi'], $d['jenis_kendaraan'], $d['warna'], $d['pemilik']);
                $stmt->execute();
                $id_kendaraan = $conn->insert_id;
            }

            // Cari tarif
            $jenis = $conn->real_escape_string($d['jenis_kendaraan']);
            $tarif = $conn->query("SELECT id_tarif FROM tb_tarif WHERE jenis_kendaraan='$jenis'")->fetch_assoc();
            $id_tarif = $tarif ? $tarif['id_tarif'] : 1;

            // Insert transaksi
            $stmt = $conn->prepare("INSERT INTO tb_transaksi (id_kendaraan, waktu_masuk, id_tarif, status, id_user, id_area) VALUES (?, NOW(), ?, 'masuk', ?, ?)");
            $stmt->bind_param("iiii", $id_kendaraan, $id_tarif, $d['id_user'], $d['id_area']);
            $stmt->execute();

            // Update area terisi +1
            $conn->query("UPDATE tb_area_parkir SET terisi = terisi + 1 WHERE id_area = {$d['id_area']}");

            // Log
            $conn->query("INSERT INTO tb_log_aktivitas (id_user, aktivitas) VALUES ({$d['id_user']}, 'Kendaraan masuk: {$d['no_polisi']}')");

            echo json_encode(["sukses" => true, "id" => $conn->insert_id]);

        } elseif ($action === 'keluar') {
            $id_parkir = intval($d['id_parkir']);
            $id_user = intval($d['id_user']);

            // Hitung biaya
            $sql = "UPDATE tb_transaksi t
                    JOIN tb_tarif tr ON t.id_tarif = tr.id_tarif
                    SET t.waktu_keluar = NOW(),
                        t.durasi_jam = GREATEST(1, CEIL(TIMESTAMPDIFF(SECOND, t.waktu_masuk, NOW()) / 3600)),
                        t.biaya_total = GREATEST(1, CEIL(TIMESTAMPDIFF(SECOND, t.waktu_masuk, NOW()) / 3600)) * tr.tarif_per_jam,
                        t.status = 'keluar'
                    WHERE t.id_parkir = $id_parkir AND t.status = 'masuk'";
            $conn->query($sql);

            // Update area terisi -1
            $trx = $conn->query("SELECT id_area FROM tb_transaksi WHERE id_parkir=$id_parkir")->fetch_assoc();
            if ($trx) {
                $conn->query("UPDATE tb_area_parkir SET terisi = GREATEST(0, terisi - 1) WHERE id_area = {$trx['id_area']}");
            }

            // Log
            $conn->query("INSERT INTO tb_log_aktivitas (id_user, aktivitas) VALUES ($id_user, 'Kendaraan keluar ID: $id_parkir')");

            echo json_encode(["sukses" => true]);
        }
        break;
}
$conn->close();
?>
