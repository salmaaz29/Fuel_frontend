// src/app/components/carburant-form/carburant-form.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { CarburantService } from '../../services/carburant.service';
import { Carburant } from '../../models/carburant';

@Component({
  selector: 'app-carburant-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './carburant-form.html',
  styleUrls: ['./carburant-form.css']
})
export class CarburantFormComponent implements OnInit {
  carburant: Carburant = { nom: '', description: '' };
  isEdit = false;

  constructor(
    private carburantService: CarburantService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.carburantService.get(+id).subscribe(data => this.carburant = data);
    }
  }

  save(): void {
    if (this.isEdit && this.carburant.id) {
      this.carburantService.update(this.carburant.id, this.carburant).subscribe(() => {
        this.router.navigate(['/carburants']);
      });
    } else {
      this.carburantService.create(this.carburant).subscribe(() => {
        this.router.navigate(['/carburants']);
      });
    }
  }
  // Dans carburant-form.component.ts
isPopularFuel(nom: string): boolean {
  if (!nom) return false;
  const popularFuels = ['Diesel', 'Essence', 'Super', 'Gazole'];
  return popularFuels.includes(nom);
}
}