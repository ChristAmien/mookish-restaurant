<?php
require_once __DIR__ . '/../config/database.php';
header('Content-Type: application/json');

try {
    $database = new Database();
    $db = $database->getConnection();
    
    $data = json_decode(file_get_contents("php://input"));
    
    if(empty($data->nom_complet) || empty($data->email) || empty($data->sujet) || empty($data->message)) {
        http_response_code(400);
        echo json_encode(["message" => "Données manquantes"]);
        exit;
    }
    
    // Générer référence
    $reference = "MSG-" . date("Ymd") . "-" . str_pad(rand(1, 999), 3, '0', STR_PAD_LEFT);
    
    // Vérifier si l'utilisateur existe
    $query = "SELECT id FROM utilisateurs WHERE email = ?";
    $stmt = $db->prepare($query);
    $stmt->execute([$data->email]);
    $user = $stmt->fetch();
    
    if($user) {
        $user_id = $user['id'];
    } else {
        $user_id = null;
    }
    
    // Enregistrer le message
    $query = "INSERT INTO contacts (utilisateur_id, nom_complet, email, telephone, sujet, message, reference) VALUES (?, ?, ?, ?, ?, ?, ?)";
    $stmt = $db->prepare($query);
    $stmt->execute([
        $user_id,
        $data->nom_complet,
        $data->email,
        $data->telephone ?? null,
        $data->sujet,
        $data->message,
        $reference
    ]);
    
    // Si newsletter cochée
    if($data->newsletter && $user_id) {
        $query = "UPDATE utilisateurs SET newsletter = TRUE WHERE id = ?";
        $stmt = $db->prepare($query);
        $stmt->execute([$user_id]);
    }
    
    http_response_code(201);
    echo json_encode([
        "message" => "Message envoyé avec succès",
        "reference" => $reference
    ]);
    
} catch(Exception $e) {
    http_response_code(500);
    echo json_encode(["message" => "Erreur serveur", "error" => $e->getMessage()]);
}
?>