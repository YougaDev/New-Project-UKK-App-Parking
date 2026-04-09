<?php
$host = "localhost";
$user = "root";
$pass = "";
$db   = "db_parkir";

$conn = new mysqli($host, $user, $pass, $db);
if ($conn->connect_error) {
    die(json_encode(["sukses" => false, "pesan" => "Koneksi gagal: " . $conn->connect_error]));
}
$conn->set_charset("utf8");
?>
