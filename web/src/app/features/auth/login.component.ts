import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  standalone: true,
  imports: [FormsModule, TranslateModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';

  auth = inject(AuthService);
  router = inject(Router);

  submit() {
    this.auth.login(this.email, this.password).subscribe({
      next: ({ token }) => {
        const user = { username: this.email.split('@')[0], email: this.email, role: 'admin' } as any;
        this.auth.setSession(token, user);
        this.router.navigateByUrl('/');
      },
      error: () => this.error = 'Credenciais inválidas'
    });
  }
}
