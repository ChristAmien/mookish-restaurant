<?php
require_once __DIR__ . '/../config/database.php';
header('Content-Type: application/json');

try {
    $database = new Database();
    $db = $database->getConnection();
    
    $query = "SELECT * FROM horaires ORDER BY FIELD(jour_semaine, 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche')";
    $stmt = $db->prepare($query);
    $stmt->execute();
    
    $horaires = $stmt->fetchAll();
    
    echo json_encode($horaires);
    
} catch(Exception $e) {
    http_response_code(500);
    echo json_encode(["message" => "Erreur serveur", "error" => $e->getMessage()]);
}
?>