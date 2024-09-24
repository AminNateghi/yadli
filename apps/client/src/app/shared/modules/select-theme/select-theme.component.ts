import { DOCUMENT } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { UserService } from '../../services/user.service';
import { IResponseUser } from '@yadli/domain';
import { Router } from '@angular/router';
import { SharedService } from '../../services/shared.service';

interface Themes {
  id: string;
  isDark: boolean;
}

@Component({
  selector: 'app-ui-select-theme',
  templateUrl: './select-theme.component.html',
  styleUrls: ['./select-theme.component.scss'],
})
export class UiSelectThemeComponent {
  userDefaults: IResponseUser | undefined;
  selectedTheme = 'retro';
  themes: Themes[] = [
    { id: 'cupcake', isDark: false },
    { id: 'retro', isDark: false },
    { id: 'pastel', isDark: false },
    { id: 'lemonade', isDark: false },
    { id: 'dim', isDark: true },
    { id: 'coffee', isDark: true },
    { id: 'sunset', isDark: true },
    { id: 'night', isDark: true },
  ];

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private sharedService: SharedService,
    private userService: UserService,
    private router: Router
  ) {
    const url = ['/register', '/login'];
    if (!url.includes(this.router.url)) {
      this.getUserDefaults();
    }
  }

  getUserDefaults() {
    const user = this.sharedService.getUser();
    if (user) {
      this.selectedTheme = user.defaultTheme;
      this.changeTheme(this.selectedTheme);
    }
  }

  changeTheme(theme: string) {
    this.document.documentElement.setAttribute('data-theme', theme);
  }

  saveTheme(theme: string) {
    this.changeTheme(theme);

    const url = ['/register', '/login'];
    if (!url.includes(this.router.url)) {
      this.userService.updateDefaults({ theme }).subscribe();
      this.userService.view().subscribe();
    }
  }

  handleChangeTheme(event: any) {
    this.selectedTheme = event.target.value;
  }

  handleSave() {
    this.saveTheme(this.selectedTheme);
  }
}
