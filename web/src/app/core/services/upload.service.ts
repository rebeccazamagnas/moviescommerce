import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_BASE } from '../../shared/api';

@Injectable({ providedIn: 'root' })
export class UploadService {
  constructor(private http: HttpClient) {}
  uploadImage(file: File) {
    const form = new FormData();
    form.append('imagem', file);
    return this.http.post<{ imageUrl: string; path: string }>(`${API_BASE}/upload`, form);
  }
}
