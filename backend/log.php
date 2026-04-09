<?php
require_once 'cors.php';
require_once 'koneksi.php';

$sql = "SELECT l.*, u.nama_lengkap, u.role
        FROM tb_log_aktivitas l
        LEFT JOIN tb_user u ON l.id_user = u.id_user
        ORDER BY l.id_log DESC";
$result = $conn->query($sql);
$data = [];
while ($row = $result->fetch_assoc()) $data[] = $row;
echo json_encode($data);
$conn->close();
?>
