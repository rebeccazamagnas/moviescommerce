import { EnvironmentProviders, importProvidersFrom } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TranslateLoader, TranslateModule, TranslateService } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';

// v16: construtor aceita http + prefix + suffix
export function httpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}

export function provideI18n(): EnvironmentProviders {
  return importProvidersFrom(
    TranslateModule.forRoot({
      defaultLanguage: 'pt',
      loader: {
        provide: TranslateLoader,
        useFactory: httpLoaderFactory,
        deps: [HttpClient],
      },
    })
  );
}

// opcional: inicialização do idioma salvo
export function initI18n(ts: TranslateService) {
  const lang = (localStorage.getItem('lang') as 'pt'|'en') || 'pt';
  ts.addLangs(['pt','en']);
  ts.use(lang);
}
