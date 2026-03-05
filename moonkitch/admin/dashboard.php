<?php
session_start();

// Vérification d'authentification
if(!isset($_SESSION['admin_logged_in']) || $_SESSION['admin_logged_in'] !== true) {
    header('Location: login.php');
    exit;
}

// Définir le chemin absolu
$root = dirname(dirname(__FILE__));
require_once $root . '/config/database.php';

try {
    $database = new Database();
    $db = $database->getConnection();
    
    // Statistiques
    $stats = [
        'reservations' => $db->query("SELECT COUNT(*) as total FROM reservations WHERE DATE(date_creation) = CURDATE()")->fetch()['total'] ?? 0,
        'messages' => $db->query("SELECT COUNT(*) as total FROM contacts WHERE statut = 'nouveau'")->fetch()['total'] ?? 0,
        'inscriptions' => $db->query("SELECT COUNT(*) as total FROM inscriptions_evenements WHERE DATE(date_inscription) = CURDATE()")->fetch()['total'] ?? 0,
        'revenu_jour' => $db->query("SELECT SUM(e.prix * i.nombre_personnes) as total FROM inscriptions_evenements i JOIN evenements e ON i.evenement_id = e.id WHERE DATE(i.date_inscription) = CURDATE() AND i.statut = 'confirmée'")->fetch()['total'] ?? 0
    ];
    
    // Réservations récentes
    $reservations = $db->query("SELECT r.*, u.nom_complet, u.email FROM reservations r JOIN utilisateurs u ON r.utilisateur_id = u.id ORDER BY r.date_creation DESC LIMIT 10")->fetchAll();
    
    // Messages récents
    $messages = $db->query("SELECT * FROM contacts ORDER BY date_reception DESC LIMIT 10")->fetchAll();
    
} catch(Exception $e) {
    die("Erreur de base de données: " . $e->getMessage());
}
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Dashboard - Le MoonKitch</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
            background: #f8f9fa; 
            color: #333;
        }
        .container { 
            max-width: 1400px; 
            margin: 0 auto; 
            padding: 20px; 
        }
        .header { 
            background: linear-gradient(135deg, #2c3e50, #1a252f);
            color: white; 
            padding: 25px 30px; 
            border-radius: 15px; 
            margin-bottom: 30px;
            box-shadow: 0 5px 20px rgba(0,0,0,0.1);
        }
        .header-top {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
        }
        .logo { display: flex; align-items: center; gap: 15px; }
        .logo i { font-size: 2.5rem; color: #e67e22; }
        .logo h1 { font-size: 1.8rem; }
        .user-info {
            display: flex;
            align-items: center;
            gap: 15px;
        }
        .logout-btn {
            padding: 8px 20px;
            background: rgba(255,255,255,0.1);
            border: 1px solid rgba(255,255,255,0.2);
            color: white;
            border-radius: 20px;
            text-decoration: none;
            transition: all 0.3s ease;
        }
        .logout-btn:hover {
            background: rgba(255,255,255,0.2);
        }
        .stats-grid { 
            display: grid; 
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); 
            gap: 25px; 
            margin-bottom: 40px; 
        }
        .stat-card { 
            background: white; 
            padding: 25px; 
            border-radius: 15px; 
            box-shadow: 0 5px 15px rgba(0,0,0,0.08);
            transition: all 0.3s ease;
            border-left: 5px solid #e67e22;
        }
        .stat-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 25px rgba(0,0,0,0.12);
        }
        .stat-card h3 { 
            color: #666; 
            font-size: 0.95rem;
            margin-bottom: 10px;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        .stat-number { 
            font-size: 2.5rem; 
            font-weight: 700; 
            color: #2c3e50; 
            margin-bottom: 10px;
        }
        .stat-card i {
            font-size: 2rem;
            color: #e67e22;
            margin-bottom: 15px;
        }
        .section { 
            background: white; 
            padding: 30px; 
            border-radius: 15px; 
            margin-bottom: 30px; 
            box-shadow: 0 5px 15px rgba(0,0,0,0.08);
        }
        .section h2 {
            color: #2c3e50;
            margin-bottom: 25px;
            padding-bottom: 15px;
            border-bottom: 3px solid #e67e22;
            display: flex;
            align-items: center;
            gap: 15px;
        }
        table { 
            width: 100%; 
            border-collapse: collapse; 
        }
        th, td { 
            padding: 15px; 
            text-align: left; 
            border-bottom: 1px solid #eaeaea; 
        }
        th { 
            background: #f8f9fa; 
            font-weight: 600;
            color: #2c3e50;
        }
        tr:hover {
            background: #f9f9f9;
        }
        .badge { 
            padding: 6px 12px; 
            border-radius: 20px; 
            font-size: 0.85em; 
            font-weight: 600;
        }
        .badge-nouveau { background: #e3f2fd; color: #1976d2; }
        .badge-confirmee { background: #e8f5e9; color: #2e7d32; }
        .badge-annulee { background: #ffebee; color: #c62828; }
        .badge-en-attente { background: #fff3e0; color: #ef6c00; }
        .actions {
            display: flex;
            gap: 10px;
        }
        .btn-action {
            padding: 6px 12px;
            border-radius: 5px;
            text-decoration: none;
            font-size: 0.85rem;
            transition: all 0.3s ease;
        }
        .btn-view { background: #e3f2fd; color: #1976d2; }
        .btn-edit { background: #fff3e0; color: #ef6c00; }
        .btn-view:hover, .btn-edit:hover {
            opacity: 0.8;
        }
        .date-info {
            color: #666;
            font-size: 0.9rem;
            margin-top: 5px;
        }
        .empty-state {
            text-align: center;
            padding: 40px 20px;
            color: #666;
        }
        .empty-state i {
            font-size: 3rem;
            margin-bottom: 20px;
            color: #ddd;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div class="header-top">
                <div class="logo">
                    <i class="fas fa-utensils"></i>
                    <div>
                        <h1>Dashboard Le MoonKitch</h1>
                        <p class="date-info"><?php echo date('d/m/Y H:i'); ?></p>
                    </div>
                </div>
                <div class="user-info">
                    <span>Connecté en tant que: <strong><?php echo $_SESSION['admin_username'] ?? 'Admin'; ?></strong></span>
                    <a href="logout.php" class="logout-btn">
                        <i class="fas fa-sign-out-alt"></i> Déconnexion
                    </a>
                </div>
            </div>
        </div>
        
        <div class="stats-grid">
            <div class="stat-card">
                <i class="fas fa-calendar-check"></i>
                <h3>Réservations aujourd'hui</h3>
                <div class="stat-number"><?php echo $stats['reservations']; ?></div>
            </div>
            <div class="stat-card">
                <i class="fas fa-envelope"></i>
                <h3>Messages non lus</h3>
                <div class="stat-number"><?php echo $stats['messages']; ?></div>
            </div>
            <div class="stat-card">
                <i class="fas fa-ticket-alt"></i>
                <h3>Inscriptions aujourd'hui</h3>
                <div class="stat-number"><?php echo $stats['inscriptions']; ?></div>
            </div>
            <div class="stat-card">
                <i class="fas fa-money-bill-wave"></i>
                <h3>Revenu du jour</h3>
                <div class="stat-number"><?php echo number_format($stats['revenu_jour'], 0, ',', ' '); ?> FCFA</div>
            </div>
        </div>
        
        <div class="section">
            <h2><i class="fas fa-calendar-alt"></i> Réservations récentes</h2>
            <?php if(count($reservations) > 0): ?>
                <table>
                    <thead>
                        <tr>
                            <th>Numéro</th>
                            <th>Nom</th>
                            <th>Date</th>
                            <th>Heure</th>
                            <th>Personnes</th>
                            <th>Statut</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach($reservations as $res): ?>
                        <tr>
                            <td><strong><?php echo htmlspecialchars($res['numero_reservation']); ?></strong></td>
                            <td>
                                <?php echo htmlspecialchars($res['nom_complet']); ?><br>
                                <small style="color: #666;"><?php echo htmlspecialchars($res['email']); ?></small>
                            </td>
                            <td><?php echo date('d/m/Y', strtotime($res['date_reservation'])); ?></td>
                            <td><?php echo substr($res['heure_reservation'], 0, 5); ?></td>
                            <td><?php echo $res['nombre_personnes']; ?></td>
                            <td>
                                <?php 
                                $badge_class = match($res['statut']) {
                                    'confirmée' => 'badge-confirmee',
                                    'annulée' => 'badge-annulee',
                                    default => 'badge-en-attente'
                                };
                                ?>
                                <span class="badge <?php echo $badge_class; ?>"><?php echo $res['statut']; ?></span>
                            </td>
                            <td class="actions">
                                <a href="#" class="btn-action btn-view">Voir</a>
                                <a href="#" class="btn-action btn-edit">Modifier</a>
                            </td>
                        </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
            <?php else: ?>
                <div class="empty-state">
                    <i class="fas fa-calendar-times"></i>
                    <h3>Aucune réservation aujourd'hui</h3>
                    <p>Les nouvelles réservations apparaîtront ici.</p>
                </div>
            <?php endif; ?>
        </div>
        
        <div class="section">
            <h2><i class="fas fa-comments"></i> Messages récents</h2>
            <?php if(count($messages) > 0): ?>
                <table>
                    <thead>
                        <tr>
                            <th>Référence</th>
                            <th>Nom</th>
                            <th>Sujet</th>
                            <th>Date</th>
                            <th>Statut</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach($messages as $msg): ?>
                        <tr>
                            <td><strong><?php echo htmlspecialchars($msg['reference']); ?></strong></td>
                            <td><?php echo htmlspecialchars($msg['nom_complet']); ?></td>
                            <td><?php echo htmlspecialchars($msg['sujet']); ?></td>
                            <td><?php echo date('d/m/Y H:i', strtotime($msg['date_reception'])); ?></td>
                            <td>
                                <?php 
                                $badge_class = match($msg['statut']) {
                                    'nouveau' => 'badge-nouveau',
                                    'traité' => 'badge-confirmee',
                                    'archivé' => 'badge-annulee',
                                    default => 'badge-en-attente'
                                };
                                ?>
                                <span class="badge <?php echo $badge_class; ?>"><?php echo $msg['statut']; ?></span>
                            </td>
                            <td class="actions">
                                <a href="#" class="btn-action btn-view">Voir</a>
                                <a href="#" class="btn-action btn-edit">Répondre</a>
                            </td>
                        </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
            <?php else: ?>
                <div class="empty-state">
                    <i class="fas fa-inbox"></i>
                    <h3>Aucun message</h3>
                    <p>Tous les messages ont été traités.</p>
                </div>
            <?php endif; ?>
        </div>
    </div>
</body>
</html>