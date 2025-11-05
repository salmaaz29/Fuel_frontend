import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { HistCarb } from '../models/hist-carb';

@Injectable({ providedIn: 'root' })
export class PrixService {
  private api = 'http://localhost:8080/ws_rest_api-1.0-SNAPSHOT/api/prix';
  constructor(private http: HttpClient) {}

ajouter(p: HistCarb): Observable<HistCarb> {
  return this.http.post<HistCarb>(this.api, p);
}

historique(stationId: number): Observable<HistCarb[]> {
  return this.http.get<HistCarb[]>(`${this.api}/station/${stationId}`);
}

prixActuel(stationId: number, carburantId: number): Observable<HistCarb> {
  return this.http.get<HistCarb>(`${this.api}/station/${stationId}/carburant/${carburantId}`);
}
}