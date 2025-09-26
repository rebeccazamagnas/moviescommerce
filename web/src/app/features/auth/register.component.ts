import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { Router } from '@angular/router';

import { User, Role } from 'src/app/shared/models'; // mesmo caminho do AuthService
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: './register.component.html',
})
export class RegisterComponent {
  // opções tipadas como Role
  roles: Role[] = ['admin', 'user'];

  // modele o form já com role default
  model: User = { username: '', email: '', password: '', role: 'user' };
  error = '';

  private auth = inject(AuthService);
  private router = inject(Router);

  submit() {
    this.auth.register(this.model).subscribe({
      next: () => this.router.navigateByUrl('/login'),
      error: () => (this.error = 'Erro ao cadastrar'),
    });
  }
}

