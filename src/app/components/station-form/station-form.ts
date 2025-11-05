// src/app/components/station-form/station-form.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { StationService } from '../../services/station.service';
import { Station } from '../../models/station';

@Component({
  selector: 'app-station-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './station-form.html',
  styleUrls: ['./station-form.css']
})
export class StationFormComponent implements OnInit {
  station: Station = { nom: '', ville: '', adresse: '' };
  isEdit = false;
loading: any;

  constructor(
    private stationService: StationService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.stationService.get(+id).subscribe(data => this.station = data);
    }
  }

  save(): void {
    if (this.isEdit && this.station.id) {
      this.stationService.update(this.station.id, this.station).subscribe(() => {
        this.router.navigate(['/stations']);
      });
    } else {
      this.stationService.create(this.station).subscribe(() => {
        this.router.navigate(['/stations']);
      });
    }
  }
}