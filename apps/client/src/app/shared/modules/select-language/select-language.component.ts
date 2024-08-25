import { DOCUMENT } from '@angular/common';
import { Component, Inject, Input, OnInit } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { Title } from '@angular/platform-browser';

type ButtonType = 'icon' | 'buttonWithIcon';

@Component({
  selector: 'app-ui-select-language',
  templateUrl: './select-language.component.html',
  styleUrls: ['./select-language.component.scss'],
})
export class UiSelectLanguageComponent implements OnInit {
  @Input() type: ButtonType = 'icon';

  selectedLang = 'fa-formal';
  languages = ['en', 'fa-formal', 'fa-informal'];

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private translocoService: TranslocoService,
    private titleService: Title
  ) {}

  ngOnInit(): void {
    const userLanguageSelected = localStorage.getItem('lang');
    if (!userLanguageSelected) localStorage.setItem('lang', this.selectedLang);
    this.selectedLang = userLanguageSelected ?? this.translocoService.getActiveLang();
    this.changeLanguage(this.selectedLang);
  }

  changeLanguage(lang: string) {
    this.translocoService.setActiveLang(lang);
    this.translocoService.selectTranslate('app.name', {}, lang).subscribe({
      next: result => {
        this.titleService.setTitle(result);
      },
    });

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
