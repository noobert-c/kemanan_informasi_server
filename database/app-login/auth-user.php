
<?php

header("Content-Type: application/json; charset=UTF-8");

require_once "../db.php";

function respond($status, $data) {
    http_response_code($status);
    echo json_encode($data);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Allow: POST");
    respond(405, ["message" => "Method tidak didukung"]);
}

$data = json_decode(file_get_contents("php://input"), true);

if (!is_array($data)) {
    respond(400, ["message" => "JSON tidak valid"]);
}

$identifier = trim($data["email"] ?? ($data["phone"] ?? ""));
$password = $data["password"] ?? "";

if ($identifier === "" || !is_string($password) || $password === "") {
    respond(422, ["message" => "Nomor handphone dan password wajib diisi"]);
}

try {
    $phoneDigits = preg_replace('/^\+?62|^0/', '', $identifier);
    $stmt = $pdo->prepare(
        "SELECT id, full_name, email, phone, password, created_at
         FROM users
         WHERE phone LIKE ? OR email = ?
         LIMIT 1"
    );

    $stmt->execute(['%' . $phoneDigits, $identifier]);
    $user = $stmt->fetch();

    if (!$user || $password !== $user["password"]) {
        respond(401, ["message" => "Nomor handphone atau password salah"]);
    }

    // Jangan kirim password ke Android.
    unset($user["password"]);

    respond(200, [
        "message" => "Login berhasil",
        "data" => $user
    ]);

} catch (PDOException $e) {
    error_log($e->getMessage());
    respond(500, ["message" => "Terjadi kesalahan database"]);
}
