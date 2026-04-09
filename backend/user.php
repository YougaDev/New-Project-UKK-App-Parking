<?php
require_once 'cors.php';
require_once 'koneksi.php';

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        $result = $conn->query("SELECT * FROM tb_user ORDER BY id_user DESC");
        $data = [];
        while ($row = $result->fetch_assoc()) $data[] = $row;
        echo json_encode($data);
        break;

    case 'POST':
        $d = json_decode(file_get_contents("php://input"), true);
        $stmt = $conn->prepare("INSERT INTO tb_user (nama_lengkap, username, password, role, status_aktif) VALUES (?, ?, ?, ?, ?)");
        $stmt->bind_param("ssssi", $d['nama_lengkap'], $d['username'], $d['password'], $d['role'], $d['status_aktif']);
        $stmt->execute();
        echo json_encode(["sukses" => true, "id" => $conn->insert_id]);
        break;

    case 'PUT':
        $d = json_decode(file_get_contents("php://input"), true);
        $stmt = $conn->prepare("UPDATE tb_user SET nama_lengkap=?, username=?, password=?, role=?, status_aktif=? WHERE id_user=?");
        $stmt->bind_param("ssssii", $d['nama_lengkap'], $d['username'], $d['password'], $d['role'], $d['status_aktif'], $d['id_user']);
        $stmt->execute();
        echo json_encode(["sukses" => true]);
        break;

    case 'DELETE':
        $id = intval($_GET['id'] ?? 0);
        $conn->query("DELETE FROM tb_user WHERE id_user=$id");
        echo json_encode(["sukses" => true]);
        break;
}
$conn->close();
?>
