// src/app/components/prix-historique/prix-historique.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { PrixService } from '../../services/prix.service';
import { StationService } from '../../services/station.service';
import { HistCarb } from '../../models/hist-carb';
import { Station } from '../../models/station';

@Component({
  selector: 'app-prix-historique',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './prix-historique.html',
  styleUrls: ['./prix-historique.css']
})
export class PrixHistoriqueComponent implements OnInit {
  stationId!: number;
  station?: Station;
  historique: HistCarb[] = [];
  prixActuel?: HistCarb;

  constructor(
    private prixService: PrixService,
    private stationService: StationService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.stationId = +this.route.snapshot.paramMap.get('stationId')!;
    this.stationService.get(this.stationId).subscribe(data => this.station = data);
    this.prixService.historique(this.stationId).subscribe(data => this.historique = data);
    // Exemple : prix actuel du carburant 1
    this.prixService.prixActuel(this.stationId, 1).subscribe(data => this.prixActuel = data);
  }
  // Dans prix-historique.component.ts
getDay(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('fr-FR', { weekday: 'short' });
}

getVariationCount(): number {
  if (!this.historique || this.historique.length < 2) return 0;
  
  let variations = 0;
  for (let i = 1; i < this.historique.length; i++) {
    if (this.historique[i].prix !== this.historique[i-1].prix) {
      variations++;
    }
  }
  return variations;
}

isPositiveTrend(history: any, index: number): boolean {
  if (index === 0 || !this.historique || index >= this.historique.length) return true;
  
  const currentPrice = history.prix;
  const previousPrice = this.historique[index - 1].prix;
  
  return currentPrice >= previousPrice;
}
}