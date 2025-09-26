import { Component, OnInit, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_BASE } from '../../../shared/api';
import { NgFor } from '@angular/common';

@Component({
  standalone: true,
  imports: [NgFor],
  templateUrl: './user-list.component.html'
})
export class UserListComponent implements OnInit {
  http = inject(HttpClient);
  users: any[] = [];
  ngOnInit() { this.http.get<any[]>(`${API_BASE}/users`).subscribe(u => this.users = u); }
}
