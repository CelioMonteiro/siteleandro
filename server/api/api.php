<?php
header("Content-Type: application/json");
require_once "conexao.php";

$acao = $_GET['acao'] ?? '';

if ($acao === 'listar_materiais') {
    $sql = "SELECT titulo, tipo, url_conteudo FROM materiais";
    $result = $conn->query($sql);
    
    $materiais = [];
    if ($result->num_rows > 0) {
        while($row = $result->fetch_assoc()) {
            $materiais[] = $row;
        }
    }
    
    echo json_encode($materiais);
} else {
    echo json_encode(["erro" => "Ação inválida"]);
}

$conn->close();
?>