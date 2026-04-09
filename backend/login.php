<?php
require_once 'cors.php';
require_once 'koneksi.php';

$data = json_decode(file_get_contents("php://input"), true);
$username = $conn->real_escape_string($data['username'] ?? '');
$password = $data['password'] ?? '';

$sql = "SELECT * FROM tb_user WHERE username='$username' AND password='$password' AND status_aktif=1";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
    $user = $result->fetch_assoc();
    // Log aktivitas
    $id = $user['id_user'];
    $conn->query("INSERT INTO tb_log_aktivitas (id_user, aktivitas) VALUES ($id, 'Login - {$user['role']}')");
    echo json_encode(["sukses" => true, "data" => $user]);
} else {
    echo json_encode(["sukses" => false, "pesan" => "Username atau password salah"]);
}
$conn->close();
?>
