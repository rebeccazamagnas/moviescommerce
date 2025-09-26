import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { NgIf } from '@angular/common';
import { TranslateService, TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, NgIf, TranslateModule],
  templateUrl: './header.component.html'
})
export class HeaderComponent {
  auth = inject(AuthService);
  t = inject(TranslateService);

  switchLang(lang: 'pt' | 'en') {
    this.t.use(lang);
    localStorage.setItem('lang', lang);
  }

  logout() { this.auth.logout(); }
}
