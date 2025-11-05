import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Station } from '../models/station';

@Injectable({ providedIn: 'root' })
export class StationService {
  private api = 'http://localhost:8080/ws_rest_api-1.0-SNAPSHOT/api/stations';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Station[]> { return this.http.get<Station[]>(this.api); }
  get(id: number): Observable<Station> { return this.http.get<Station>(`${this.api}/${id}`); }
  create(s: Station): Observable<Station> { return this.http.post<Station>(this.api, s); }
  update(id: number, s: Station): Observable<Station> { return this.http.put<Station>(`${this.api}/${id}`, s); }
  delete(id: number): Observable<void> { return this.http.delete<void>(`${this.api}/${id}`); }
}