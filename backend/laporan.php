<?php
require_once 'cors.php';
require_once 'koneksi.php';

$dari = $conn->real_escape_string($_GET['dari'] ?? date('Y-m-01'));
$sampai = $conn->real_escape_string($_GET['sampai'] ?? date('Y-m-d'));

$sql = "SELECT t.*, k.no_polisi, k.jenis_kendaraan, a.nama_area
        FROM tb_transaksi t
        LEFT JOIN tb_kendaraan k ON t.id_kendaraan = k.id_kendaraan
        LEFT JOIN tb_area_parkir a ON t.id_area = a.id_area
        WHERE DATE(t.waktu_masuk) BETWEEN '$dari' AND '$sampai'
        ORDER BY t.waktu_masuk DESC";
$result = $conn->query($sql);
$data = [];
$total = 0;
while ($row = $result->fetch_assoc()) {
    $data[] = $row;
    $total += $row['biaya_total'];
}
echo json_encode(["data" => $data, "total_pendapatan" => $total]);
$conn->close();
?>
