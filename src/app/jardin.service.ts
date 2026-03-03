import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Jardin } from './jardin';

@Injectable({
  providedIn: 'root'
})
export class JardinService {
  private apiUrl = 'http://localhost:3000/jardins';

  constructor(private http: HttpClient) { }

  private getHttpOptions() {
    return {
      headers: new HttpHeaders({
        'Content-Type': 'application/json'
      })
    };
  }

  // READ - Obtenir tous les jardins
  getAllJardins(): Observable<Jardin[]> {
    return this.http.get<Jardin[]>(this.apiUrl);
  }

  // READ - Obtenir un jardin par ID
  getJardinById(id: string): Observable<Jardin> {
    return this.http.get<Jardin>(`${this.apiUrl}/${id}`);
  }

  // CREATE - Ajouter un nouveau jardin
  createJardin(jardin: Jardin): Observable<Jardin> {
    return this.http.post<Jardin>(this.apiUrl, jardin, this.getHttpOptions());
  }

  // UPDATE - Modifier un jardin existant
  updateJardin(id: string, jardin: Jardin): Observable<Jardin> {
    return this.http.put<Jardin>(`${this.apiUrl}/${id}`, jardin, this.getHttpOptions());
  }

  // DELETE - Supprimer un jardin
  deleteJardin(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // TOGGLE STATUS - Changer le statut d'un jardin
  toggleStatus(id: string): Observable<Jardin> {
    return this.http.patch<Jardin>(`${this.apiUrl}/${id}/status`, {}, this.getHttpOptions());
  }
}
