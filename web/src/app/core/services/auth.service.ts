import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_BASE } from '../../shared/api';
import { User, Role } from '../../shared/models'; // <- garanta que o barrel exporta Role também

type LoginResponse = { token: string; user: User | (Omit<User, 'role'> & { role?: string }) };
type BackendRole = 'ADMIN' | 'USER';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _user = signal<User | null>(this.load());

  constructor(private http: HttpClient) {}

  user() { return this._user(); }
  isLoggedIn() { return !!this._user(); }
  isAdmin() { return this._user()?.role === 'admin'; }

  login(email: string, password: string) {
   
    return this.http.post<LoginResponse>(`${API_BASE}/login`, { email, password });
  }


  setSessionFromLogin(resp: LoginResponse) {
    const normalized = this.normalizeUser(resp.user);
    this.setSession(resp.token, normalized);
  }

  setSession(token: string, user: User) {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    this._user.set(user);
  }


  register(user: User) {
    const payload = {
      ...user,
      role: (user.role?.toUpperCase() as BackendRole) ?? undefined,
    };
    return this.http.post<User>(`${API_BASE}/users`, payload);
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this._user.set(null);
  }

  token() { return localStorage.getItem('token'); }


  fetchMe() {
    return this.http.get<User>(`${API_BASE}/me`);
  }

  // ---------- helpers ----------
  private load(): User | null {
    const raw = localStorage.getItem('user');
    if (!raw) return null;
    try {
      return this.normalizeUser(JSON.parse(raw));
    } catch {
      localStorage.removeItem('user');
      return null;
    }
  }


  private normalizeUser(u: any): User {
    const role = (u?.role as string | undefined)?.toLowerCase() as Role | undefined;
    return { ...u, role };
  }
}
