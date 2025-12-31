import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Vale } from '../models/vale.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ValesService {
  private http = inject(HttpClient);
  private apiUrl = 'https://vales-regalo.onrender.com/api'; // Tu backend local

  login(password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, { password });
  }

  getVales() {
    return this.http.get<Vale[]>(`${this.apiUrl}/vales`);
  }

  canjearVale(id: number) {
    return this.http.post(`${this.apiUrl}/vales/canjear/${id}`, {});
  }
}