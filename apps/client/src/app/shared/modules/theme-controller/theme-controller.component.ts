import { DOCUMENT } from '@angular/common';
import { Component, Inject, Input } from '@angular/core';
import { UserService } from '../../services/user.service';
import { IResponseUser } from '@yadli/domain';

type ButtonType = 'icon' | 'buttonWithIcon';

interface Themes {
  id: string;
  isDark: boolean;
}

@Component({
  selector: 'app-ui-theme-controller',
  templateUrl: './theme-controller.component.html',
  styleUrls: ['./theme-controller.component.scss'],
})
export class UiThemeControllerComponent {
  @Input() type: ButtonType = 'icon';

  userDefaults: IResponseUser | undefined;
  selectedTheme = 'retro';
  defaultTheme = '';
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

  constructor(@Inject(DOCUMENT) private document: Document, private userService: UserService) {
    this.getUserDefaults();
  }

  getUserDefaults() {
    this.userService.view().subscribe({
      next: result => {
        const theme = result.defaultTheme;
        if (theme) {
          localStorage.setItem('theme', theme);
          this.selectedTheme = theme;
          this.changeTheme(theme);
        } else {
          const userThemeSelected = localStorage.getItem('theme');
          if (!userThemeSelected) localStorage.setItem('theme', this.selectedTheme);
          this.selectedTheme = userThemeSelected ?? 'retro';
          this.changeTheme(this.selectedTheme);
        }
      },
    });
  }

  changeTheme(theme: string) {
    this.document.documentElement.setAttribute('data-theme', theme);
    this.userService.updateDefaults({ theme }).subscribe();
  }

  handleChangeTheme(event: any) {
    this.selectedTheme = event.target.value;
  }

  handleSave() {
    const themeName = this.selectedTheme;
    localStorage.setItem('theme', themeName);
    this.changeTheme(themeName);
  }
}
