import 'zone.js';

import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './app/layout/header/header.component';
import { TranslateService } from '@ngx-translate/core';
import { initI18n } from './app/shared/translate/i18n.config';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent],
  template: `<app-header></app-header><main class="container py-3"><router-outlet></router-outlet></main>`
})
class AppComponent {}

bootstrapApplication(AppComponent, appConfig)
  .then(ref => {
    const ts = ref.injector.get(TranslateService);
    initI18n(ts);
  })
  .catch(err => console.error(err));
