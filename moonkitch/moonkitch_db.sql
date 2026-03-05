-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Hôte : 127.0.0.1
-- Généré le : sam. 13 déc. 2025 à 21:39
-- Version du serveur : 10.4.32-MariaDB
-- Version de PHP : 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `moonkitch_db`
--

-- --------------------------------------------------------

--
-- Structure de la table `commandes_plats`
--

CREATE TABLE `commandes_plats` (
  `id` int(11) NOT NULL,
  `utilisateur_id` int(11) DEFAULT NULL,
  `plats` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`plats`)),
  `total` decimal(10,2) NOT NULL,
  `statut` enum('en attente','préparation','prête','livrée','annulée') DEFAULT 'en attente',
  `date_commande` timestamp NOT NULL DEFAULT current_timestamp(),
  `date_livraison` timestamp NULL DEFAULT NULL,
  `notes` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `contacts`
--

CREATE TABLE `contacts` (
  `id` int(11) NOT NULL,
  `utilisateur_id` int(11) DEFAULT NULL,
  `nom_complet` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `telephone` varchar(20) DEFAULT NULL,
  `sujet` enum('reservation','information','event','allergy','feedback','workshop','partnership','catering','other') NOT NULL,
  `message` text NOT NULL,
  `reference` varchar(20) NOT NULL,
  `statut` enum('nouveau','en cours','traité','archivé') DEFAULT 'nouveau',
  `date_reception` timestamp NOT NULL DEFAULT current_timestamp(),
  `date_traitement` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `evenements`
--

CREATE TABLE `evenements` (
  `id` int(11) NOT NULL,
  `titre` varchar(200) NOT NULL,
  `description` text DEFAULT NULL,
  `date_evenement` date NOT NULL,
  `heure_debut` time NOT NULL,
  `duree` int(11) DEFAULT NULL,
  `prix` decimal(10,2) DEFAULT NULL,
  `capacite_max` int(11) DEFAULT NULL,
  `categorie` enum('gastronomie','musique','atelier','fete') NOT NULL,
  `type_evenement` enum('public','workshop','prive') DEFAULT 'public',
  `image_url` varchar(255) DEFAULT NULL,
  `lieu` varchar(100) DEFAULT 'Restaurant Le MoonKitch',
  `statut` enum('à venir','complet','annulé','terminé') DEFAULT 'à venir',
  `date_creation` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `evenements`
--

INSERT INTO `evenements` (`id`, `titre`, `description`, `date_evenement`, `heure_debut`, `duree`, `prix`, `capacite_max`, `categorie`, `type_evenement`, `image_url`, `lieu`, `statut`, `date_creation`) VALUES
(1, 'Voyage Culinaire en Afrique de l\'Ouest', 'Une soirée immersive dédiée aux saveurs du Ghana, de la Côte d\'Ivoire et du Sénégal. Menu dégustation de 5 plats accompagné d\'explications sur les traditions culinaires.', '2024-12-15', '19:00:00', 240, 49000.00, 30, 'gastronomie', 'public', NULL, 'Restaurant Le MoonKitch', 'à venir', '2025-12-12 18:31:23'),
(2, 'Soirée Jazz & Saveurs', 'Concert live du \"African Jazz Trio\" accompagné d\'un menu spécial créé par notre chef. Ambiance chaleureuse garantie dans notre salle décorée aux couleurs des fêtes.', '2024-12-22', '20:00:00', 240, 42250.00, 50, 'musique', 'public', NULL, 'Restaurant Le MoonKitch', 'à venir', '2025-12-12 18:31:23'),
(3, 'Atelier Sauces Africaines', 'Apprenez à préparer 3 sauces traditionnelles : sauce graine, sauce arachide et sauce gombo. Découvrez les secrets des épices et des techniques de préparation.', '2025-01-10', '10:00:00', 180, 78000.00, 12, 'atelier', 'workshop', NULL, 'Restaurant Le MoonKitch', 'à venir', '2025-12-12 18:31:23');

-- --------------------------------------------------------

--
-- Structure de la table `horaires`
--

CREATE TABLE `horaires` (
  `id` int(11) NOT NULL,
  `jour_semaine` enum('lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche') NOT NULL,
  `ouverture_matin` time DEFAULT NULL,
  `fermeture_matin` time DEFAULT NULL,
  `ouverture_soir` time DEFAULT NULL,
  `fermeture_soir` time DEFAULT NULL,
  `ouvert` tinyint(1) DEFAULT 1,
  `notes` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `horaires`
--

INSERT INTO `horaires` (`id`, `jour_semaine`, `ouverture_matin`, `fermeture_matin`, `ouverture_soir`, `fermeture_soir`, `ouvert`, `notes`) VALUES
(1, 'lundi', '11:30:00', '15:00:00', '19:00:00', '23:00:00', 1, 'Service continu'),
(2, 'mardi', NULL, NULL, NULL, NULL, 0, 'Fermé le mardi'),
(3, 'mercredi', '11:30:00', '15:00:00', '19:00:00', '23:00:00', 1, 'Service continu'),
(4, 'jeudi', '11:30:00', '15:00:00', '19:00:00', '23:00:00', 1, 'Service continu'),
(5, 'vendredi', '11:30:00', '15:00:00', '19:00:00', '23:30:00', 1, 'Ouvert plus tard'),
(6, 'samedi', '11:30:00', '23:30:00', NULL, NULL, 1, 'Ouvert toute la journée'),
(7, 'dimanche', '11:30:00', '22:00:00', NULL, NULL, 1, 'Dernière commande à 21:30');

-- --------------------------------------------------------

--
-- Structure de la table `inscriptions_evenements`
--

CREATE TABLE `inscriptions_evenements` (
  `id` int(11) NOT NULL,
  `evenement_id` int(11) NOT NULL,
  `utilisateur_id` int(11) NOT NULL,
  `nombre_personnes` int(11) DEFAULT 1,
  `notes` text DEFAULT NULL,
  `statut` enum('confirmée','en attente','annulée') DEFAULT 'en attente',
  `date_inscription` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `plats`
--

CREATE TABLE `plats` (
  `id` int(11) NOT NULL,
  `nom` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `prix` decimal(10,2) NOT NULL,
  `categorie` enum('entrees','plats','desserts','boissons') NOT NULL,
  `tags` set('vegetarien','epice','populaire','fait maison','traditionnel','nouveau') DEFAULT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `disponible` tinyint(1) DEFAULT 1,
  `ordre_affichage` int(11) DEFAULT 0,
  `date_ajout` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `plats`
--

INSERT INTO `plats` (`id`, `nom`, `description`, `prix`, `categorie`, `tags`, `image_url`, `disponible`, `ordre_affichage`, `date_ajout`) VALUES
(1, 'Salade Africaine', 'Mélange de légumes frais avec avocat, tomates, oignon rouge et arachides grillées, assaisonné d\'une vinaigrette au citron vert et gingembre.', 3200.00, 'entrees', 'vegetarien,populaire', NULL, 1, 1, '2025-12-12 18:30:31'),
(2, 'Salade de Fruits Tropicaux', 'Assortiment de fruits de saison : mangue, papaye, ananas, fruit de la passion et noix de coco fraîche, arrosé de jus de gingembre.', 5800.00, 'entrees', 'vegetarien,fait maison', NULL, 1, 2, '2025-12-12 18:30:31'),
(3, 'Brochettes Suya', 'Brochettes de bœuf marinées aux épices suya (cacahuètes, gingembre, piment), grillées au charbon de bois et servies avec oignons crus.', 7000.00, 'entrees', 'traditionnel', NULL, 1, 3, '2025-12-12 18:30:31'),
(4, 'Foutou Sauce Graine', 'Foutou de banane plantain pilée accompagné d\'une sauce graine (sauce à base de graines de paliste) avec viande de bœuf et poisson fumé.', 5000.00, 'plats', 'populaire,traditionnel', NULL, 1, 1, '2025-12-12 18:30:31'),
(5, 'Foutou Sauce Arachide', 'Foutou d\'igname servi avec une riche sauce arachide contenant du poulet, de la viande et des légumes, parfumée aux feuilles de baobab.', 6000.00, 'plats', 'fait maison,traditionnel', NULL, 1, 2, '2025-12-12 18:30:31'),
(6, 'Riz Jollof au Poulet', 'Riz cuisiné dans une sauce tomate épicée avec poulet, légumes et épices africaines, garni de plantains frits.', 3500.00, 'plats', 'epice', NULL, 1, 3, '2025-12-12 18:30:31'),
(7, 'Crêpe au Chocolat & Noix de Coco', 'Crêpes fines garnies de chocolat fondu et de noix de coco râpée, saupoudrées de sucre glace et accompagnées de fruits frais.', 3500.00, 'desserts', 'vegetarien,populaire', NULL, 1, 1, '2025-12-12 18:30:31'),
(8, 'Galettes de Manioc au Miel', 'Petites galettes croustillantes à base de manioc, parfumées à la vanille et servies avec du miel local et des amandes grillées.', 1000.00, 'desserts', 'vegetarien,traditionnel', NULL, 1, 2, '2025-12-12 18:30:31'),
(9, 'Jus de Bissap', 'Jus rafraîchissant à base de fleurs d\'hibiscus, légèrement sucré et parfumé à la menthe fraîche, servi frais ou avec des glaçons.', 1500.00, 'boissons', 'traditionnel', NULL, 1, 1, '2025-12-12 18:30:31'),
(10, 'Jus de Tamarin', 'Jus acidulé et sucré extrait des fruits du tamarin, riche en vitamines et parfait pour accompagner les plats épicés.', 2000.00, 'boissons', 'populaire', NULL, 1, 2, '2025-12-12 18:30:31');

-- --------------------------------------------------------

--
-- Structure de la table `reservations`
--

CREATE TABLE `reservations` (
  `id` int(11) NOT NULL,
  `utilisateur_id` int(11) DEFAULT NULL,
  `numero_reservation` varchar(20) NOT NULL,
  `date_reservation` date NOT NULL,
  `heure_reservation` time NOT NULL,
  `nombre_personnes` int(11) NOT NULL CHECK (`nombre_personnes` > 0 and `nombre_personnes` <= 30),
  `occasion` varchar(50) DEFAULT NULL,
  `demandes_speciales` text DEFAULT NULL,
  `statut` enum('confirmée','annulée','en attente') DEFAULT 'en attente',
  `date_creation` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `utilisateurs`
--

CREATE TABLE `utilisateurs` (
  `id` int(11) NOT NULL,
  `nom_complet` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `telephone` varchar(20) DEFAULT NULL,
  `date_inscription` timestamp NOT NULL DEFAULT current_timestamp(),
  `newsletter` tinyint(1) DEFAULT 0
) ;

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `commandes_plats`
--
ALTER TABLE `commandes_plats`
  ADD PRIMARY KEY (`id`),
  ADD KEY `utilisateur_id` (`utilisateur_id`),
  ADD KEY `idx_statut` (`statut`),
  ADD KEY `idx_date` (`date_commande`);

--
-- Index pour la table `contacts`
--
ALTER TABLE `contacts`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `reference` (`reference`),
  ADD KEY `utilisateur_id` (`utilisateur_id`),
  ADD KEY `idx_statut` (`statut`),
  ADD KEY `idx_date` (`date_reception`);

--
-- Index pour la table `evenements`
--
ALTER TABLE `evenements`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_date_evenement` (`date_evenement`),
  ADD KEY `idx_categorie` (`categorie`),
  ADD KEY `idx_statut` (`statut`);

--
-- Index pour la table `horaires`
--
ALTER TABLE `horaires`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `jour_semaine` (`jour_semaine`),
  ADD KEY `idx_jour` (`jour_semaine`);

--
-- Index pour la table `inscriptions_evenements`
--
ALTER TABLE `inscriptions_evenements`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_inscription` (`evenement_id`,`utilisateur_id`),
  ADD KEY `utilisateur_id` (`utilisateur_id`);

--
-- Index pour la table `plats`
--
ALTER TABLE `plats`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_categorie` (`categorie`),
  ADD KEY `idx_disponible` (`disponible`);

--
-- Index pour la table `reservations`
--
ALTER TABLE `reservations`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `numero_reservation` (`numero_reservation`),
  ADD KEY `utilisateur_id` (`utilisateur_id`),
  ADD KEY `idx_date` (`date_reservation`),
  ADD KEY `idx_statut` (`statut`);

--
-- Index pour la table `utilisateurs`
--
ALTER TABLE `utilisateurs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `commandes_plats`
--
ALTER TABLE `commandes_plats`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `contacts`
--
ALTER TABLE `contacts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `evenements`
--
ALTER TABLE `evenements`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT pour la table `horaires`
--
ALTER TABLE `horaires`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT pour la table `inscriptions_evenements`
--
ALTER TABLE `inscriptions_evenements`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `plats`
--
ALTER TABLE `plats`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT pour la table `reservations`
--
ALTER TABLE `reservations`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `utilisateurs`
--
ALTER TABLE `utilisateurs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `commandes_plats`
--
ALTER TABLE `commandes_plats`
  ADD CONSTRAINT `commandes_plats_ibfk_1` FOREIGN KEY (`utilisateur_id`) REFERENCES `utilisateurs` (`id`) ON DELETE SET NULL;

--
-- Contraintes pour la table `contacts`
--
ALTER TABLE `contacts`
  ADD CONSTRAINT `contacts_ibfk_1` FOREIGN KEY (`utilisateur_id`) REFERENCES `utilisateurs` (`id`) ON DELETE SET NULL;

--
-- Contraintes pour la table `inscriptions_evenements`
--
ALTER TABLE `inscriptions_evenements`
  ADD CONSTRAINT `inscriptions_evenements_ibfk_1` FOREIGN KEY (`evenement_id`) REFERENCES `evenements` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `inscriptions_evenements_ibfk_2` FOREIGN KEY (`utilisateur_id`) REFERENCES `utilisateurs` (`id`) ON DELETE CASCADE;

--
-- Contraintes pour la table `reservations`
--
ALTER TABLE `reservations`
  ADD CONSTRAINT `reservations_ibfk_1` FOREIGN KEY (`utilisateur_id`) REFERENCES `utilisateurs` (`id`) ON DELETE SET NULL;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
