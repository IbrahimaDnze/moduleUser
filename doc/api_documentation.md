# Documentation des Endpoints - Module User (MUP)

Ce document répertorie tous les endpoints disponibles dans le `module_user`.
Le préfixe de base pour toutes les routes est : `/api/v1/mup`

## Utilisateurs (`/user`)

### 1. Création / Récupération du compte par défaut

Permet de créer un compte "invité" ou de récupérer un compte existant basé sur un identifiant unique (ex: ID de l'appareil).

- **URL** : `/api/v1/mup/user/default`
- **Méthode** : `POST`
- **Corps de la requête** :
  ```json
  {
    "uniqueId": "string (obligatoire)"
  }
  ```
- **Réponse Succès (200 OK)** :
  ```json
  {
    "_id": "67916c...",
    "uniqueId": "device_id_123",
    "is_default": true,
    "type": "patient",
    "role": "user",
    "is_ligned_in": false,
    "last_login": "2026-01-22T...",
    "__v": 0
  }
  ```
- **Notes** : Un profil par défaut est automatiquement créé en arrière-plan si l'utilisateur n'existait pas.

### 2. Inscription

Enregistre un nouvel utilisateur avec email/téléphone et mot de passe.

- **URL** : `/api/v1/mup/user/register`
- **Méthode** : `POST`
- **Corps de la requête** :
  ```json
  {
    "email": "user@example.com (optionnel)",
    "telephone": "0123456789 (obligatoire si pas d'email)",
    "password": "password123 (obligatoire)",
    "type": "patient" | "medecin" (par défaut patient)
  }
  ```
- **Réponse Succès (201 Created)** : L'objet utilisateur créé.
- **Notes** : Un profil par défaut est automatiquement créé en arrière-plan.

### 3. Connexion (Login)

Permet de se connecter en utilisant soit l'email, soit le numéro de téléphone.

- **URL** : `/api/v1/mup/user/login`
- **Méthode** : `POST`
- **Corps de la requête** :
  ```json
  {
    "identifier": "string (email ou téléphone)",
    "password": "string"
  }
  ```
- **Réponse Succès (200 OK)** : L'objet utilisateur avec mise à jour du `last_login` et `is_ligned_in: true`.
- **Réponse Erreur (401 Unauthorized)** : `{ "message": "Identifiants invalides" }`

## Profils (`/profile`)

### 1. Récupérer un profil

Récupère les informations du profil d'un utilisateur.

- **URL** : `/api/v1/mup/profile/:userId`
- **Méthode** : `GET`
- **Réponse Succès (200 OK)** :
  ```json
  {
    "_id": "67916c...",
    "userId": "67916c...",
    "firstName": "Jean",
    "lastName": "Dupont",
    "avatar": "/uploads/avatars/avatar-1737582531000.png",
    "is_default": false,
    "is_verified": false
  }
  ```

### 2. Mettre à jour un profil

Met à jour les informations du profil et télécharge un avatar.

- **URL** : `/api/v1/mup/profile/:userId`
- **Méthode** : `PUT`
- **Type de contenu** : `multipart/form-data`
- **Corps de la requête** :
  - `firstName` (string, optionnel)
  - `lastName` (string, optionnel)
  - `bio` (string, optionnel)
  - `email` (string, optionnel) - Met à jour l'email de l'utilisateur.
  - `telephone` (string, optionnel) - Met à jour le téléphone de l'utilisateur.
  - `password` (string, optionnel) - Met à jour le mot de passe de l'utilisateur (sera haché).
  - `avatar` (file, optionnel) - L'image de l'avatar au format JPEG, PNG, JPG ou WEBP.
- **Réponse Succès (200 OK)** : L'objet profil mis à jour.
- **Notes** :
  - Le champ `is_default` passe automatiquement à `false` pour l'utilisateur ET le profil lors d'une mise à jour.
  - L'avatar est stocké dans le dossier `public/uploads/avatars`.
