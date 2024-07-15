import { Component } from '@angular/core';

@Component({
  selector: 'app-ui-theme-controller',
  templateUrl: './theme-controller.component.html',
  styleUrls: ['./theme-controller.component.scss'],
})
export class UiThemeControllerComponent {
  handleChangeTheme(event: any) {
    console.log(event.target.value);
  }
}
