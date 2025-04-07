import { Injectable } from '@angular/core';
import { TranslocoLoader } from '@jsverse/transloco';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class TranslocoHttpLoader implements TranslocoLoader {
  // private http = inject(HttpClient);
  constructor(private http: HttpClient) {}

  getTranslation(lang: string) {
    // return this.http.get<Translation>(`./assets/i18n/${lang}.json`);
    return this.http.get(`./assets/i18n/${lang}.json`);
  }
}
