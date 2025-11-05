// src/app/components/station-list/station-list.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';  // ← IMPORTE ÇA
import { StationService } from '../../services/station.service';
import { Station } from '../../models/station';

@Component({
  selector: 'app-station-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule  // ← AJOUTE ÇA ICI
  ],
  templateUrl: './station-list.html',
  styleUrls: ['./station-list.css']
})
export class StationListComponent implements OnInit {
  stations: Station[] = [];

  constructor(private stationService: StationService) {}

  ngOnInit() {
    this.stationService.getAll().subscribe(data => this.stations = data);
  }

  supprimer(id: number) {
    if (confirm('Supprimer cette station ?')) {
      this.stationService.delete(id).subscribe(() => this.ngOnInit());
    }
  }
}