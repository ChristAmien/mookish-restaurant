<?php
require_once __DIR__ . '/../config/database.php';
header('Content-Type: application/json');

try {
    $database = new Database();
    $db = $database->getConnection();
    
    $categorie = $_GET['categorie'] ?? null;
    $type = $_GET['type'] ?? null;
    
    $query = "SELECT * FROM evenements WHERE statut = 'à venir'";
    $params = [];
    
    if($categorie) {
        $query .= " AND categorie = ?";
        $params[] = $categorie;
    }
    
    if($type) {
        $query .= " AND type_evenement = ?";
        $params[] = $type;
    }
    
    $query .= " ORDER BY date_evenement, heure_debut";
    
    $stmt = $db->prepare($query);
    $stmt->execute($params);
    
    $evenements = $stmt->fetchAll();
    
    // Compter les inscriptions pour chaque événement
    foreach($evenements as &$event) {
        $query = "SELECT COUNT(*) as inscrits FROM inscriptions_evenements WHERE evenement_id = ? AND statut = 'confirmée'";
        $stmt = $db->prepare($query);
        $stmt->execute([$event['id']]);
        $inscriptions = $stmt->fetch();
        $event['inscriptions'] = $inscriptions['inscrits'];
        $event['places_disponibles'] = $event['capacite_max'] - $event['inscriptions'];
    }
    
    echo json_encode($evenements);
    
} catch(Exception $e) {
    http_response_code(500);
    echo json_encode(["message" => "Erreur serveur", "error" => $e->getMessage()]);
}
?>