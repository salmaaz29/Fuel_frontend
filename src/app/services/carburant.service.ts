import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Carburant } from '../models/carburant';

@Injectable({ providedIn: 'root' })
export class CarburantService {
  private api = 'http://localhost:8080/ws_rest_api-1.0-SNAPSHOT/api/carburants';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Carburant[]> { return this.http.get<Carburant[]>(this.api); }
  get(id: number): Observable<Carburant> { return this.http.get<Carburant>(`${this.api}/${id}`); }
  create(c: Carburant): Observable<Carburant> { return this.http.post<Carburant>(this.api, c); }
  update(id: number, c: Carburant): Observable<Carburant> { return this.http.put<Carburant>(`${this.api}/${id}`, c); }
  delete(id: number): Observable<void> { return this.http.delete<void>(`${this.api}/${id}`); }
}