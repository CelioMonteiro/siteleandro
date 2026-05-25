<?php
$host = "localhost";
$usuario = "root"; // Altere se o seu usuário for outro
$senha = "";       // Altere se tiver senha
$banco = "xadrez_academy";

$conn = new mysqli($host, $usuario, $senha, $banco);

if ($conn->connect_error) {
    die(json_encode(["erro" => "Falha na conexão: " . $conn->connect_error]));
}
?>