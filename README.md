# ⚡ DevSprint — Mini Jira Personnel

> Gestion agile de sprints et tickets, avec Kanban board, burndown chart et export JSON.  
> Projet académique M1 Développement Logiciel.

---

## ✨ Aperçu

DevSprint est une application web full-stack de gestion agile simplifiée, inspirée de Jira. Elle permet aux développeurs de gérer leurs sprints, d'organiser leurs tickets (feature, bug, refactor) sur un tableau Kanban interactif, de visualiser la progression via un burndown chart, et d'exporter leurs données en JSON.

---

## 🛠 Stack Technique

| Couche | Technologies |
|--------|-------------|
| **Frontend** | React 18, TypeScript (strict), Vite, TailwindCSS, Radix UI, Chart.js, React DnD |
| **State Management** | Context API + `useReducer` (reducers purs, sans effets de bord) |
| **Backend** | Node.js, Express, TypeScript, Zod (validation) |
| **Base de données** | PostgreSQL, Prisma ORM |
| **Tooling** | ESLint, ts-node-dev, dotenv |

---

## 📁 Architecture du Projet

```
devsprint/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── Sidebar.tsx          # Liste des sprints, création/suppression
│   │   │   │   └── Header.tsx           # Nom sprint, filtres, actions export/theme
│   │   │   ├── ticket/
│   │   │   │   ├── TicketCard.tsx       # Carte ticket draggable
│   │   │   │   └── TicketModal.tsx      # Modal création/édition/suppression
│   │   │   ├── kanban/
│   │   │   │   ├── KanbanBoard.tsx      # Board principal 3 colonnes
│   │   │   │   └── KanbanColumn.tsx     # Colonne avec drop zone
│   │   │   └── dashboard/
│   │   │       └── Dashboard.tsx        # Modal burndown chart + stats
│   │   ├── context/
│   │   │   └── AppContext.tsx           # Global state, reducer, actions async
│   │   ├── models/
│   │   │   └── types.ts                 # Interfaces TypeScript (Sprint, Ticket, etc.)
│   │   ├── services/
│   │   │   └── api.ts                   # Client HTTP (sprintApi, ticketApi)
│   │   ├── utils/
│   │   │   └── helpers.ts               # cn(), formatDate(), calculateBurndown()
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css                    # TailwindCSS + design system
│   ├── index.html
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── tsconfig.json
│
└── backend/
    ├── src/
    │   ├── controllers/
    │   │   ├── sprint.controller.ts     # CRUD sprints + export
    │   │   └── ticket.controller.ts     # CRUD tickets + reorder
    │   ├── routes/
    │   │   ├── sprint.routes.ts
    │   │   └── ticket.routes.ts
    │   ├── middleware/
    │   │   └── errorHandler.ts          # Gestion centralisée des erreurs
    │   ├── models/
    │   │   └── prisma.ts                # Client Prisma singleton
    │   ├── validators/
    │   │   └── schemas.ts               # Schémas Zod
    │   └── index.ts                     # Point d'entrée Express
    ├── prisma/
    │   ├── schema.prisma                # Modèles Sprint + Ticket
    │   └── seed.ts                      # Données de démarrage
    ├── .env.example
    ├── package.json
    └── tsconfig.json
```

---

## 🚀 Installation & Lancement

### Prérequis

- Node.js >= 18.x
- PostgreSQL >= 14
- npm ou yarn

---

### 1. Cloner le projet

```bash
git clone https://github.com/votre-utilisateur/devsprint.git
cd devsprint
```

---

### 2. Configuration de la base de données

Créer une base PostgreSQL :

```sql
CREATE DATABASE devsprint;
```

---

### 3. Backend

```bash
cd backend

# Installer les dépendances
npm install

# Configurer les variables d'environnement
cp .env.example .env
```

Éditer le fichier `.env` :

```env
DATABASE_URL="postgresql://VOTRE_USER:VOTRE_PASSWORD@localhost:5432/devsprint"
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

```bash
# Générer le client Prisma
npm run db:generate

# Appliquer les migrations
npm run db:migrate

# (Optionnel) Peupler la DB avec des données de démo
npm run db:seed

# Lancer le serveur en développement
npm run dev
```

Le backend démarre sur **http://localhost:3001**

---

### 4. Frontend

```bash
cd ../frontend

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

L'application est accessible sur **http://localhost:5173**

---

### 5. Lancement en production

```bash
# Backend
cd backend
npm run build
npm run start

# Frontend
cd frontend
npm run build
npm run preview
```

---

## 🗄️ API REST

### Sprints

| Méthode | Route | Description |
|---------|-------|-------------|
| `GET` | `/api/sprints` | Lister tous les sprints (avec tickets) |
| `POST` | `/api/sprints` | Créer un sprint |
| `GET` | `/api/sprints/:id` | Récupérer un sprint par ID |
| `PATCH` | `/api/sprints/:id` | Modifier un sprint |
| `DELETE` | `/api/sprints/:id` | Supprimer un sprint (cascade tickets) |
| `GET` | `/api/sprints/export` | Exporter tout en JSON |

### Tickets

| Méthode | Route | Description |
|---------|-------|-------------|
| `GET` | `/api/tickets` | Lister les tickets (filtres: sprintId, type, status) |
| `POST` | `/api/tickets` | Créer un ticket |
| `GET` | `/api/tickets/:id` | Récupérer un ticket |
| `PATCH` | `/api/tickets/:id` | Modifier un ticket |
| `DELETE` | `/api/tickets/:id` | Supprimer un ticket |
| `PATCH` | `/api/tickets/reorder` | Réordonner plusieurs tickets |

---

## 🎮 Utilisation

### Gestion des Sprints
- Créer un sprint via le bouton **+** dans la sidebar
- Cliquer sur un sprint pour le sélectionner (sprint actif)
- Survoler un sprint pour afficher le bouton de suppression (**×**)

### Gestion des Tickets
- Cliquer **New Ticket** dans le header pour créer un ticket
- Choisir le type (feature/bug/refactor), le statut et les story points (Fibonacci)
- Cliquer sur une carte ticket pour l'éditer ou la supprimer

### Kanban Board
- Glisser-déposer les tickets entre les colonnes (Backlog → In Progress → Done)
- Filtrer par type via les boutons dans le header (All / Feature / Bug / Refactor)
- La barre de progression affiche les story points complétés / total

### Dashboard & Burndown Chart
- Cliquer **Dashboard** dans le header
- Visualiser les stats du sprint actif et le burndown chart (Chart.js)
- Courbe idéale (pointillés) vs progression réelle

### Export JSON
- Cliquer **Export** dans le header
- Télécharge un fichier `devsprint-export.json` contenant tous les sprints et tickets

---

## 🎨 Design System

| Élément | Style |
|---------|-------|
| Fond principal | `#0f1520` (dark navy) |
| Fond sidebar | `#0a0e17` |
| Cartes | `#161b27` + border `rgba(255,255,255,0.1)` |
| Accent | Indigo `#6366f1` |
| Badge Feature | Bleu `bg-blue-500/15 text-blue-400` |
| Badge Bug | Rouge `bg-red-500/15 text-red-400` |
| Badge Refactor | Violet `bg-violet-500/15 text-violet-400` |
| Police | Inter (UI), JetBrains Mono (codes) |

---

## 🧪 Commandes utiles

```bash
# Ouvrir Prisma Studio (GUI base de données)
cd backend && npm run db:studio

# Réinitialiser la base de données
cd backend && npx prisma migrate reset

# Vérifier les types TypeScript
cd frontend && npx tsc --noEmit
cd backend && npx tsc --noEmit
```

---

## 📋 Modèles de données

### Sprint
```typescript
{
  id: string           // UUID
  name: string
  startDate: Date | null
  endDate: Date | null
  tickets: Ticket[]    // Relation one-to-many
  createdAt: Date
  updatedAt: Date
}
```

### Ticket
```typescript
{
  id: string               // UUID
  title: string
  description: string
  type: 'feature' | 'bug' | 'refactor'
  status: 'backlog' | 'in_progress' | 'done'
  storyPoints: number      // 1-100
  order: number            // Position dans la colonne
  sprintId: string         // FK → Sprint
  createdAt: Date
  updatedAt: Date
}
```

---

## 🏗️ Principes Architecturaux

- **Reducers purs** : aucun effet de bord dans `appReducer`, toutes les mutations asynchrones sont dans les actions du contexte
- **Séparation UI / Logique métier** : les composants ne font pas d'appels API directs, tout passe par le contexte
- **Service layer** : `api.ts` centralise tous les appels HTTP
- **Typage strict** : `noImplicitAny`, `strict: true` activés sur front et back
- **Validation Zod** : tout body entrant est validé côté backend avant traitement
- **Gestion d'erreurs centralisée** : middleware `errorHandler` unifié

---

## 👨‍💻 Auteur

Projet académique M1 Développement Logiciel  
Stack : React · TypeScript · Tailwind · Node.js · Prisma · PostgreSQL
