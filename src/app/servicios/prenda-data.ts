import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Prenda } from '../prenda';

@Injectable({
  providedIn: 'root'
})
export class PrendaDataService {

  private URL = 'https://6a51905ec576c846dcba64e9.mockapi.io/prendas';

  // Estado compartido: prenda seleccionada para editar
  prendaAEditar: Prenda | null = null;

  constructor(private http: HttpClient) { }

  // Método GET: Trae toda la ropa de MockAPI
  public getAll(): Observable<Prenda[]> {
    return this.http.get<Prenda[]>(this.URL);
  }

  // Método POST: Guarda una nueva prenda
  public save(prenda: Prenda): Observable<Prenda> {
    return this.http.post<Prenda>(this.URL, prenda);
  }

  // Método DELETE: Elimina una prenda por su ID
  public delete(id: string | number): Observable<void> {
    return this.http.delete<void>(`${this.URL}/${id}`);
  }

  // Método PUT: Actualiza una prenda existente
  public update(id: string | number, prenda: Prenda): Observable<Prenda> {
    return this.http.put<Prenda>(`${this.URL}/${id}`, prenda);
  }
}