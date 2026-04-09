<?php
require_once 'cors.php';
require_once 'koneksi.php';

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        $result = $conn->query("SELECT * FROM tb_kendaraan ORDER BY id_kendaraan DESC");
        $data = [];
        while ($row = $result->fetch_assoc()) $data[] = $row;
        echo json_encode($data);
        break;

    case 'POST':
        $d = json_decode(file_get_contents("php://input"), true);
        $stmt = $conn->prepare("INSERT INTO tb_kendaraan (no_polisi, jenis_kendaraan, warna, pemilik) VALUES (?, ?, ?, ?)");
        $stmt->bind_param("ssss", $d['no_polisi'], $d['jenis_kendaraan'], $d['warna'], $d['pemilik']);
        $stmt->execute();
        echo json_encode(["sukses" => true, "id" => $conn->insert_id]);
        break;

    case 'PUT':
        $d = json_decode(file_get_contents("php://input"), true);
        $stmt = $conn->prepare("UPDATE tb_kendaraan SET no_polisi=?, jenis_kendaraan=?, warna=?, pemilik=? WHERE id_kendaraan=?");
        $stmt->bind_param("ssssi", $d['no_polisi'], $d['jenis_kendaraan'], $d['warna'], $d['pemilik'], $d['id_kendaraan']);
        $stmt->execute();
        echo json_encode(["sukses" => true]);
        break;

    case 'DELETE':
        $id = intval($_GET['id'] ?? 0);
        $conn->query("DELETE FROM tb_kendaraan WHERE id_kendaraan=$id");
        echo json_encode(["sukses" => true]);
        break;
}
$conn->close();
?>
