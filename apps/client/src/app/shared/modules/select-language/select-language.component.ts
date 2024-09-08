import { DOCUMENT } from '@angular/common';
import { Component, Inject, Input, OnInit } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { Title } from '@angular/platform-browser';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';

const keyLanguage = 'lang';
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
    private titleService: Title,
    private userService: UserService,
    private router: Router
  ) {
    const url = ['/register', '/login'];
    if (!url.includes(this.router.url)) {
      this.getUserDefaults();
    }
  }

  ngOnInit(): void {
    const userLanguageSelected = localStorage.getItem(keyLanguage);
    if (!userLanguageSelected) localStorage.setItem(keyLanguage, this.selectedLang);
    this.selectedLang = userLanguageSelected ?? this.translocoService.getActiveLang();
    this.changeLanguage(this.selectedLang);
  }

  getUserDefaults() {
    this.userService.view().subscribe({
      next: result => {
        const lang = result.defaultLanguage;
        if (lang) {
          localStorage.setItem(keyLanguage, lang);
          this.selectedLang = lang;
          this.changeLanguage(lang);
        } else {
          const userSelectedTheme = localStorage.getItem(keyLanguage);
          if (!userSelectedTheme) localStorage.setItem(keyLanguage, this.selectedLang);
          this.selectedLang = userSelectedTheme ?? 'fa-formal';
          this.changeLanguage(this.selectedLang);
        }
      },
    });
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

    const url = ['/register', '/login'];
    if (!url.includes(this.router.url)) {
      this.userService.updateDefaults({ language: lang }).subscribe();
    }
  }

  handleChooseLang(value: any) {
    this.selectedLang = value.target.value;
  }

  handleSaveLanguage() {
    localStorage.setItem(keyLanguage, this.selectedLang);
    this.changeLanguage(this.selectedLang);
  }
}
