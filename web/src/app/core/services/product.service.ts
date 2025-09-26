import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_BASE } from '../../shared/api';
import { Product } from '../../shared/models';

@Injectable({ providedIn: 'root' })
export class ProductService {
  constructor(private http: HttpClient) {}
  list() { return this.http.get<Product[]>(`${API_BASE}/movies`); }
  get(id: string) { return this.http.get<Product>(`${API_BASE}/movies/${id}`); }
  create(p: Product) { return this.http.post<Product>(`${API_BASE}/movies`, p); }
  update(id: string, p: Partial<Product>) { return this.http.put<Product>(`${API_BASE}/movies/${id}`, p); }
  remove(id: string) { return this.http.delete<void>(`${API_BASE}/movies/${id}`); }
}
