<?php
require_once __DIR__ . '/../config/database.php';
header('Content-Type: application/json');

try {
    $database = new Database();
    $db = $database->getConnection();
    
    $categorie = $_GET['categorie'] ?? null;
    
    if($categorie && in_array($categorie, ['entrees', 'plats', 'desserts', 'boissons'])) {
        $query = "SELECT * FROM plats WHERE categorie = ? AND disponible = TRUE ORDER BY ordre_affichage";
        $stmt = $db->prepare($query);
        $stmt->execute([$categorie]);
    } else {
        $query = "SELECT * FROM plats WHERE disponible = TRUE ORDER BY categorie, ordre_affichage";
        $stmt = $db->prepare($query);
        $stmt->execute();
    }
    
    $plats = $stmt->fetchAll();
    
    // Transformer les tags en array
    foreach($plats as &$plat) {
        if($plat['tags']) {
            $plat['tags'] = explode(',', $plat['tags']);
        } else {
            $plat['tags'] = [];
        }
    }
    
    echo json_encode($plats);
    
} catch(Exception $e) {
    http_response_code(500);
    echo json_encode(["message" => "Erreur serveur", "error" => $e->getMessage()]);
}
?>