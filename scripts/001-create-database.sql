-- Script de création de la base de données eBank
-- Elasri_Yahia & Hilmi_Yousra Bank

-- Création de la base de données
CREATE DATABASE IF NOT EXISTS ebank_db;
USE ebank_db;

-- Table des rôles
CREATE TABLE IF NOT EXISTS roles (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE
);

-- Table des utilisateurs
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    role_id BIGINT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (role_id) REFERENCES roles(id)
);

-- Table des clients
CREATE TABLE IF NOT EXISTS clients (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    prenom VARCHAR(100) NOT NULL,
    numero_identite VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    adresse TEXT,
    user_id BIGINT UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Table des comptes bancaires
CREATE TABLE IF NOT EXISTS comptes (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    rib VARCHAR(23) NOT NULL UNIQUE,
    solde DECIMAL(15, 2) DEFAULT 0.00,
    type_compte ENUM('COURANT', 'EPARGNE') DEFAULT 'COURANT',
    statut ENUM('ACTIF', 'BLOQUE', 'FERME') DEFAULT 'ACTIF',
    client_id BIGINT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES clients(id)
);

-- Table des opérations
CREATE TABLE IF NOT EXISTS operations (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    type_operation ENUM('DEPOT', 'RETRAIT', 'VIREMENT') NOT NULL,
    montant DECIMAL(15, 2) NOT NULL,
    date_operation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    description TEXT,
    compte_source_id BIGINT NOT NULL,
    compte_destination_id BIGINT,
    FOREIGN KEY (compte_source_id) REFERENCES comptes(id),
    FOREIGN KEY (compte_destination_id) REFERENCES comptes(id)
);

-- Insertion des rôles par défaut
INSERT INTO roles (name) VALUES ('ROLE_ADMIN'), ('ROLE_AGENT_GUICHET'), ('ROLE_CLIENT');

-- Insertion d'un utilisateur admin par défaut (mot de passe: admin123)
-- Le mot de passe est hashé avec BCrypt
INSERT INTO users (username, password, email, role_id) 
VALUES ('admin', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZRGdjGj/n3.rsL7FbLpnEVHp.B3Ue', 'admin@ebank.com', 1);

-- Insertion d'un agent guichet par défaut (mot de passe: agent123)
INSERT INTO users (username, password, email, role_id) 
VALUES ('agent', '$2a$10$EqKcp1WFKVQISheBxkQJqeG3DZsDB7hilmZ1V.M2AEhYGHGJmqKKq', 'agent@ebank.com', 2);
