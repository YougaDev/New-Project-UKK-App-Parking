<?php
require_once 'cors.php';
require_once 'koneksi.php';

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        $result = $conn->query("SELECT * FROM tb_area_parkir");
        $data = [];
        while ($row = $result->fetch_assoc()) $data[] = $row;
        echo json_encode($data);
        break;

    case 'POST':
        $d = json_decode(file_get_contents("php://input"), true);
        $stmt = $conn->prepare("INSERT INTO tb_area_parkir (nama_area, kapasitas, terisi) VALUES (?, ?, ?)");
        $stmt->bind_param("sii", $d['nama_area'], $d['kapasitas'], $d['terisi']);
        $stmt->execute();
        echo json_encode(["sukses" => true, "id" => $conn->insert_id]);
        break;

    case 'PUT':
        $d = json_decode(file_get_contents("php://input"), true);
        $stmt = $conn->prepare("UPDATE tb_area_parkir SET nama_area=?, kapasitas=?, terisi=? WHERE id_area=?");
        $stmt->bind_param("siii", $d['nama_area'], $d['kapasitas'], $d['terisi'], $d['id_area']);
        $stmt->execute();
        echo json_encode(["sukses" => true]);
        break;

    case 'DELETE':
        $id = intval($_GET['id'] ?? 0);
        $conn->query("DELETE FROM tb_area_parkir WHERE id_area=$id");
        echo json_encode(["sukses" => true]);
        break;
}
$conn->close();
?>