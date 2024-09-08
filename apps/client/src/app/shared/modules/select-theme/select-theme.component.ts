import { DOCUMENT } from '@angular/common';
import { Component, Inject, Input } from '@angular/core';
import { UserService } from '../../services/user.service';
import { IResponseUser } from '@yadli/domain';
import { Router } from '@angular/router';

const keyTheme = 'theme';
type ButtonType = 'icon' | 'buttonWithIcon';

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
  @Input() type: ButtonType = 'icon';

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

  constructor(@Inject(DOCUMENT) private document: Document, private userService: UserService, private router: Router) {
    const url = ['/register', '/login'];
    if (!url.includes(this.router.url)) {
      console.log(url);

      this.getUserDefaults();
    }
  }

  getUserDefaults() {
    this.userService.view().subscribe({
      next: result => {
        const theme = result.defaultTheme;
        if (theme) {
          localStorage.setItem(keyTheme, theme);
          this.selectedTheme = theme;
          this.changeTheme(theme);
        } else {
          const userSelectedTheme = localStorage.getItem(keyTheme);
          if (!userSelectedTheme) localStorage.setItem(keyTheme, this.selectedTheme);
          this.selectedTheme = userSelectedTheme ?? 'retro';
          this.changeTheme(this.selectedTheme);
        }
      },
    });
  }

  changeTheme(theme: string) {
    this.document.documentElement.setAttribute('data-theme', theme);

    const url = ['/register', '/login'];
    if (!url.includes(this.router.url)) {
      this.userService.updateDefaults({ theme }).subscribe();
    }
  }

  handleChangeTheme(event: any) {
    this.selectedTheme = event.target.value;
  }

  handleSave() {
    const themeName = this.selectedTheme;
    localStorage.setItem(keyTheme, themeName);
    this.changeTheme(themeName);
  }
}
