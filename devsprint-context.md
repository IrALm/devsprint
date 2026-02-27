# 📄 CONTEXT FILE — DevSprint

## 1. Nom du projet

**DevSprint — Mini Jira Personnel**

---

## 2. Objectif du projet

Développer une application web de gestion de tickets orientée développeur permettant de gérer des sprints, des features et des bugs, avec visualisation de progression via un burndown chart.

Le projet doit démontrer :

- Architecture logicielle propre (séparation des responsabilités)
- Modélisation métier cohérente
- Utilisation de TypeScript strict
- Gestion d’état structurée
- UI moderne et professionnelle
- Interaction fluide (drag & drop)

Projet niveau **M1 Développement Logiciel**.

---

## 3. Concept Fonctionnel

Application de gestion agile simplifiée permettant :

- Création de tickets (feature, bug, refactor)
- Organisation par sprint
- Gestion de statut (backlog, in_progress, done)
- Estimation via story points
- Visualisation burndown chart
- Export des données en JSON

---

## 4. Fonctionnalités Principales

### Gestion des Sprints

- Création / suppression de sprint
- Sélection d’un sprint actif
- Date de début / fin (optionnel)

### Gestion des Tickets

Chaque ticket contient :

- id (UUID)
- title (string)
- description (string)
- type : `feature | bug | refactor`
- status : `backlog | in_progress | done`
- storyPoints : number
- sprintId (relation)

Fonctionnalités :

- CRUD tickets
- Drag & drop entre colonnes
- Filtrage par type
- Mise à jour du statut

---

### Burndown Chart

- Calcul automatique :
  - Total story points du sprint
  - Points restants
- Affichage graphique via Chart.js
- Mise à jour dynamique

---

### Export

- Export JSON complet des sprints + tickets
- Téléchargement fichier local

---

## 5. Stack Technique

### Front-end

- React
- TypeScript
- Vite
- TailwindCSS
- Radix UI
- Chart.js
- Context API + useReducer

### Architecture Front

Structure recommandée :
src/
  components/
  features/
  context/
  models/
  services/
  utils/


Principes :

- Logique métier centralisée dans les reducers
- UI découplée de la logique métier
- Typage strict
- Composants réutilisables

---

### Back-end

- Node.js
- Express
- API REST
- Architecture MVC légère
- Validation avec Zod
- CORS activé

Routes principales :

- GET /sprints
- POST /sprints
- GET /tickets
- POST /tickets
- PATCH /tickets/:id
- DELETE /tickets/:id

---

### Base de Données

- PostgreSQL
- Prisma ORM

Modèles principaux :

#### Sprint

- id
- name
- startDate
- endDate
- tickets[]

#### Ticket

- id
- title
- description
- type
- status
- storyPoints
- sprintId (FK)

Relation :

- Un Sprint possède plusieurs Tickets.
- Un Ticket appartient à un seul Sprint.

---

## 6. UX / UI Requirements

### Layout global

- Sidebar gauche : liste des sprints
- Header :
  - Nom sprint actif
  - Bouton export
  - Switch dark / light mode
- Main :
  - Kanban board 3 colonnes :
    - Backlog
    - In Progress
    - Done
- Dashboard modal :
  - Burndown chart

---

### Design System

Style :

- Minimal
- Moderne
- Professionnel
- Dark mode par défaut

Couleurs badges :

- Feature → bleu
- Bug → rouge
- Refactor → violet

UI :

- Coins arrondis
- Ombres légères
- Espacements cohérents
- Micro-animations subtiles
- Drag & drop fluide

---

## 7. Contraintes Techniques

- TypeScript strict mode activé
- Code modulaire
- Séparation UI / logique métier
- Reducers purs (pas d’effets de bord)
- Validation backend avec Zod
- Gestion d’erreurs API propre

---

## 8. Objectif Pédagogique

Le projet doit démontrer :

- Conception orientée domaine (Sprint / Ticket)
- Architecture front structurée
- Gestion d’état avancée
- Intégration base relationnelle
- Communication client / serveur
- Visualisation de données
- UX moderne et cohérente

---

## 9. Niveau attendu

Projet académique M1 :

- Architecture claire
- Code lisible
- Typage strict
- Bonne organisation
- UI propre
- Logique métier cohérente
- Documentation minimale