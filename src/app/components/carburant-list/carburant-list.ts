// src/app/components/carburant-list/carburant-list.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule , Router} from '@angular/router';
import { CarburantService } from '../../services/carburant.service';
import { Carburant } from '../../models/carburant';


@Component({
  selector: 'app-carburant-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './carburant-list.html',
  styleUrls: ['./carburant-list.css']
})
export class CarburantListComponent implements OnInit {

  carburants: Carburant[] = [];
  constructor(
    private carburantService: CarburantService,
    private router: Router  // Injecté pour navigation
  ) {}

  ngOnInit(): void {
    this.carburantService.getAll().subscribe(data => this.carburants = data);
  }
  // NOUVEAU : Aller au formulaire d'ajout
  nouveau(): void {
    this.router.navigate(['/carburants/add']);
  }

  // NOUVEAU : Aller au formulaire de modification
  modifier(carburant: Carburant): void {
    this.router.navigate(['/carburants/edit', carburant.id]);
  }

  supprimer(id: number): void {
    if (confirm('Supprimer ce carburant ?')) {
      this.carburantService.delete(id).subscribe(() => this.ngOnInit());
    }
  }
  isPopular(nom: string): boolean {
  const popularFuels = ['Essence', 'Diesel', 'Super', 'Gazole'];
  return popularFuels.includes(nom);
}

isPremium(nom: string): boolean {
  const premiumFuels = ['Super', 'Premium', 'Excelium', 'Ultimate'];
  return premiumFuels.some(premium => nom.toLowerCase().includes(premium.toLowerCase()));
}

}