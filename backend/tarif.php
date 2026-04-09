<?php
require_once 'cors.php';
require_once 'koneksi.php';

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        $result = $conn->query("SELECT * FROM tb_tarif");
        $data = [];
        while ($row = $result->fetch_assoc()) $data[] = $row;
        echo json_encode($data);
        break;

    case 'POST':
        $d = json_decode(file_get_contents("php://input"), true);
        $stmt = $conn->prepare("INSERT INTO tb_tarif (jenis_kendaraan, tarif_per_jam) VALUES (?, ?)");
        $stmt->bind_param("sd", $d['jenis_kendaraan'], $d['tarif_per_jam']);
        $stmt->execute();
        echo json_encode(["sukses" => true, "id" => $conn->insert_id]);
        break;

    case 'PUT':
        $d = json_decode(file_get_contents("php://input"), true);
        $stmt = $conn->prepare("UPDATE tb_tarif SET jenis_kendaraan=?, tarif_per_jam=? WHERE id_tarif=?");
        $stmt->bind_param("sdi", $d['jenis_kendaraan'], $d['tarif_per_jam'], $d['id_tarif']);
        $stmt->execute();
        echo json_encode(["sukses" => true]);
        break;

    case 'DELETE':
        $id = intval($_GET['id'] ?? 0);
        $conn->query("DELETE FROM tb_tarif WHERE id_tarif=$id");
        echo json_encode(["sukses" => true]);
        break;
}
$conn->close();
?>
