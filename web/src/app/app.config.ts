import { ApplicationConfig, provideAppInitializer, inject } from '@angular/core';
import { provideRouter, withViewTransitions } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';

import { appRoutes } from './app.routes';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { provideI18n, initI18n } from './shared/translate/i18n.config';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(appRoutes, withViewTransitions()),
    provideHttpClient(withInterceptors([authInterceptor])),
    provideI18n(),
    provideAppInitializer(() => {
      const ts = inject(TranslateService);
     
      initI18n(ts);
    
    }),
  ],
};