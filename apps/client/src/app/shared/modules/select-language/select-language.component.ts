import { DOCUMENT } from '@angular/common';
import { Router } from '@angular/router';
import { Component, Inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { TranslocoService } from '@jsverse/transloco';
import { UserService } from '../../services/user.service';
import { SharedService } from '../../services/shared.service';
import { DEFAULT_LANGUAGE, SUPPORTED_LANGUAGES } from '@yadli/domain';

@Component({
  selector: 'app-ui-select-language',
  templateUrl: './select-language.component.html',
  styleUrls: ['./select-language.component.scss'],
})
export class UiSelectLanguageComponent {
  selectedLang = DEFAULT_LANGUAGE;
  languages = SUPPORTED_LANGUAGES;

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private translocoService: TranslocoService,
    private titleService: Title,
    private userService: UserService,
    private sharedService: SharedService,
    private router: Router
  ) {
    const url = ['/register', '/login'];
    if (!url.includes(this.router.url)) {
      this.getUserDefaults();
    }
  }

  getUserDefaults() {
    const user = this.sharedService.getUser();
    if (user?.email) {
      this.selectedLang = user.defaultLanguage;
      this.changeLanguage(this.selectedLang);
    }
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

  saveLanguage(lang: string) {
    this.changeLanguage(lang);

    const url = ['/register', '/login'];
    if (!url.includes(this.router.url)) {
      this.userService.updateDefaults({ language: lang }).subscribe();
      this.userService.view().subscribe();
    }
  }

  handleChooseLang(value: any) {
    this.selectedLang = value.target.value;
  }

  handleSaveLanguage() {
    this.saveLanguage(this.selectedLang);
  }
}
