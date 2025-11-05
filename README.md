# Fuel Management Frontend - Application Angular

Interface utilisateur moderne pour la gestion des stations-service et prix des carburants, développée avec Angular.

## 🛠 Technologies Utilisées

- **Angular 15+** - Framework frontend
- **TypeScript** - Langage de programmation
- **HTML5/CSS3** - Structure et style
  
## 🏗 Architecture du Projet
```
src/
├── app/
│ ├── components/ # Composants Angular
│ │ ├── station-list/ # Liste des stations
│ │ ├── station-form/ # Formulaire station
│ │ ├── carburant-list/ # Liste des carburants
│ │ ├── carburant-form/ # Formulaire carburant
│ │ ├── prix-form/ # Saisie des prix
│ │ └── prix-historique/ # Historique des prix
│ ├── models/ # Interfaces TypeScript
│ │ ├── station.ts
│ │ ├── carburant.ts
│ │ └── hist-carb.ts
│ ├── services/ # Services HTTP
│ │ ├── station.service.ts
│ │ ├── carburant.service.ts
│ │ └── prix.service.ts
│ └── app-routing.module.ts # Routing
```
##  Composants

### station-list :
Affichage et gestion de la liste des stations
### station-form :
Création et modification des stations
### carburant-list :
Gestion des types de carburants
### carburant-form :
Ajout et modification des carburants
### prix-form : 
Saisie des prix carburants par station
### prix-historique : 
Consultation de l'historique des prix

##  Services

### StationService
Méthodes CRUD complètes pour la gestion des stations :
- `getAll()`, `get()`
- `create()`, `update()`, `delete()`

### CarburantService
Gestion des types de carburants :
- `getAll()`, `get()`
- `create()`, `update()`, `delete()`

### PrixService
Gestion des prix et historique :
- `ajouter()` - Ajout d'un nouveau prix
- `historique()` - Historique par station
- `prixActuel()` - Dernier prix d'un carburant

##  Installation et Démarrage

### Prérequis
- Node.js 16+
- npm 
- Angular CLI 15+

### Installation

1. **Cloner le projet**
```
git clone https://github.com/salmaaz29/Fuel_frontend.git
cd Fuel_frontend
```
2. **Installer les dépendances**
```
npm install
```
3. **Démarrer l'application**
```
ng serve
```
4. **Ouvrir dans le navigateur**
```
http://localhost:4200
```
5. **Configuration**
Backend URL
Assurez-vous que le backend est démarré sur :
```
http://localhost:8080
