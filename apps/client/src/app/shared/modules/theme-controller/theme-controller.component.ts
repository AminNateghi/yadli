import { DOCUMENT } from '@angular/common';
import { Component, Inject, Input } from '@angular/core';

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

  constructor(@Inject(DOCUMENT) private document: Document) {
    const userThemeSelected = localStorage.getItem('theme');
    if (!userThemeSelected) localStorage.setItem('theme', this.selectedTheme);
    this.selectedTheme = userThemeSelected ?? 'retro';
    this.changeTheme(this.selectedTheme);
  }

  changeTheme(theme: string) {
    this.document.documentElement.setAttribute('data-theme', theme);
  }

  handleChangeTheme(event: any) {
    this.selectedTheme = event.target.value;
  }

  handleSave() {
    localStorage.setItem('theme', this.selectedTheme);
    this.changeTheme(this.selectedTheme);
  }
}
