<?php
require_once __DIR__ . '/../config/database.php';
header('Content-Type: application/json');

try {
    $database = new Database();
    $db = $database->getConnection();
    
    $method = $_SERVER['REQUEST_METHOD'];
    
    switch($method) {
        case 'POST':
            $data = json_decode(file_get_contents("php://input"));
            
            // Validation
            if(empty($data->nom_complet) || empty($data->email) || empty($data->date_reservation) || empty($data->heure_reservation)) {
                http_response_code(400);
                echo json_encode(["message" => "Données manquantes"]);
                exit;
            }
            
            // Vérifier si l'utilisateur existe
            $query = "SELECT id FROM utilisateurs WHERE email = ?";
            $stmt = $db->prepare($query);
            $stmt->execute([$data->email]);
            $user = $stmt->fetch();
            
            if(!$user) {
                // Créer l'utilisateur
                $query = "INSERT INTO utilisateurs (nom_complet, email, telephone, newsletter) VALUES (?, ?, ?, ?)";
                $stmt = $db->prepare($query);
                $stmt->execute([
                    $data->nom_complet,
                    $data->email,
                    $data->telephone ?? null,
                    $data->newsletter ?? false
                ]);
                $user_id = $db->lastInsertId();
            } else {
                $user_id = $user['id'];
            }
            
            // Générer numéro de réservation
            $numero_reservation = "MK-" . date("Ymd") . "-" . str_pad(rand(1, 999), 3, '0', STR_PAD_LEFT);
            
            // Créer la réservation
            $query = "INSERT INTO reservations (utilisateur_id, numero_reservation, date_reservation, heure_reservation, nombre_personnes, occasion, demandes_speciales) VALUES (?, ?, ?, ?, ?, ?, ?)";
            $stmt = $db->prepare($query);
            $stmt->execute([
                $user_id,
                $numero_reservation,
                $data->date_reservation,
                $data->heure_reservation,
                $data->nombre_personnes,
                $data->occasion ?? null,
                $data->demandes_speciales ?? null
            ]);
            
            http_response_code(201);
            echo json_encode([
                "message" => "Réservation créée avec succès",
                "numero_reservation" => $numero_reservation
            ]);
            break;
            
        case 'GET':
            $numero = $_GET['numero'] ?? null;
            
            if($numero) {
                $query = "SELECT r.*, u.nom_complet, u.email, u.telephone 
                         FROM reservations r 
                         JOIN utilisateurs u ON r.utilisateur_id = u.id 
                         WHERE r.numero_reservation = ?";
                $stmt = $db->prepare($query);
                $stmt->execute([$numero]);
                $reservation = $stmt->fetch();
                
                if($reservation) {
                    echo json_encode($reservation);
                } else {
                    http_response_code(404);
                    echo json_encode(["message" => "Réservation non trouvée"]);
                }
            } else {
                // Pour admin: lister toutes les réservations
                $query = "SELECT r.*, u.nom_complet, u.email FROM reservations r JOIN utilisateurs u ON r.utilisateur_id = u.id ORDER BY date_reservation DESC LIMIT 50";
                $stmt = $db->prepare($query);
                $stmt->execute();
                echo json_encode($stmt->fetchAll());
            }
            break;
    }
    
} catch(Exception $e) {
    http_response_code(500);
    echo json_encode(["message" => "Erreur serveur", "error" => $e->getMessage()]);
}
?>