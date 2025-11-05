// src/app/components/prix-form/prix-form.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { StationService } from '../../services/station.service';
import { CarburantService } from '../../services/carburant.service';
import { PrixService } from '../../services/prix.service';
import { Station } from '../../models/station';
import { Carburant } from '../../models/carburant';
import { HistCarb } from '../../models/hist-carb';

@Component({
  selector: 'app-prix-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule
  ],
  templateUrl: './prix-form.html',
  styleUrls: ['./prix-form.css']
})
export class PrixFormComponent implements OnInit {
  stations: Station[] = [];
  carburants: Carburant[] = [];
  prix: HistCarb = {
    station: { id: 0 },
    carburant: { id: 0 },
    prix: 0,
    date: this.getTodayISODate() // Date du jour au format ISO par défaut
  };

  constructor(
    private stationService: StationService,
    private carburantService: CarburantService,
    private prixService: PrixService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.stationService.getAll().subscribe(data => this.stations = data);
    this.carburantService.getAll().subscribe(data => this.carburants = data);
  }

  // Méthode pour obtenir la date du jour au format ISO (yyyy-MM-dd)
  private getTodayISODate(): string {
    const today = new Date();
    const year = today.getFullYear();
    const month = (today.getMonth() + 1).toString().padStart(2, '0');
    const day = today.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  // Méthode pour convertir une date au format ISO
  private convertToISODate(dateString: string): string {
    if (!dateString) return this.getTodayISODate();
    
    // Si la date est déjà au format yyyy-MM-dd, la retourner telle quelle
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
      return dateString;
    }
    
    // Convertir de dd-MM-yyyy vers yyyy-MM-dd
    const parts = dateString.split('-');
    if (parts.length === 3 && parts[0].length === 2 && parts[1].length === 2 && parts[2].length === 4) {
      const day = parts[0];
      const month = parts[1];
      const year = parts[2];
      return `${year}-${month}-${day}`;
    }
    
    return this.getTodayISODate(); // Fallback à la date du jour
  }

  ajouter(): void {
    // Validation finale
    if (!this.prix.station.id || !this.prix.carburant.id || !this.prix.prix || !this.prix.date) {
      alert('Veuillez remplir tous les champs');
      return;
    }

    // Préparer les données pour l'envoi avec la date au format ISO
    const prixToSend = {
      ...this.prix,
      date: this.convertToISODate(this.prix.date)
    };

    console.log('Données envoyées:', prixToSend); // Pour debug

    this.prixService.ajouter(prixToSend).subscribe({
      next: () => {
        alert('Prix ajouté avec succès !');
        this.router.navigate(['/stations']);
      },
      error: (err) => {
        console.error('Erreur complète:', err);
        alert('Erreur lors de l\'ajout du prix: ' + (err.error?.message || err.message));
      }
    });
  }
  // Dans prix-form.component.ts
getStationName(stationId: number): string {
  const station = this.stations.find(s => s.id === stationId);
  return station ? station.nom : 'Station inconnue';
}

getCarburantName(carburantId: number): string {
  const carburant = this.carburants.find(c => c.id === carburantId);
  return carburant ? carburant.nom : 'Carburant inconnu';
}
}