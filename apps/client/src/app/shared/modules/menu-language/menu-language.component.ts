import { DOCUMENT } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';

@Component({
  selector: 'app-ui-menu-language',
  templateUrl: './menu-language.component.html',
  styleUrls: ['./menu-language.component.scss'],
})
export class UiMenuLanguageComponent {
  selectedLang = 'fa-formal';
  languages = ['en', 'fa-formal', 'fa-informal'];

  constructor(@Inject(DOCUMENT) private document: Document, private translocoService: TranslocoService) {
    const userLanguageSelected = localStorage.getItem('lang');
    if (!userLanguageSelected) localStorage.setItem('lang', this.selectedLang);
    this.selectedLang = userLanguageSelected ?? translocoService.getActiveLang();
    this.changeLanguage(this.selectedLang);
  }

  changeLanguage(lang: string) {
    this.translocoService.setActiveLang(this.selectedLang);

    if (lang == 'en') {
      this.document.documentElement.lang = 'en';
      this.document.documentElement.dir = 'ltr';
    } else {
      this.document.documentElement.lang = 'fa';
      this.document.documentElement.dir = 'rtl';
    }
  }

  handleChooseLang(value: any) {
    this.selectedLang = value.target.value;
  }

  handleSaveLanguage() {
    localStorage.setItem('lang', this.selectedLang);
    this.changeLanguage(this.selectedLang);
  }
}
