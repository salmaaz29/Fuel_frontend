// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { StationListComponent } from './components/station-list/station-list';
import { StationFormComponent } from './components/station-form/station-form';
import { CarburantListComponent } from './components/carburant-list/carburant-list';
import { CarburantFormComponent } from './components/carburant-form/carburant-form'; // À créer
import { PrixFormComponent } from './components/prix-form/prix-form';
import { PrixHistoriqueComponent } from './components/prix-historique/prix-historique';

export const routes: Routes = [
  { path: '', redirectTo: '/stations', pathMatch: 'full' },
  { path: 'stations', component: StationListComponent },
  { path: 'stations/add', component: StationFormComponent },
  { path: 'stations/edit/:id', component: StationFormComponent },
  // NOUVEAU : Routes pour Carburant
  { path: 'carburants', component: CarburantListComponent },
  { path: 'carburants/add', component: CarburantFormComponent },
  { path: 'carburants/edit/:id', component: CarburantFormComponent },
  { path: 'prix', component: PrixFormComponent },
  { path: 'historique/:stationId', component: PrixHistoriqueComponent }
];