import { Component } from '@angular/core';

@Component({
  selector: 'app-drawer-menu',
  templateUrl: './drawer-menu.component.html',
  styleUrls: ['./drawer-menu.component.scss'],
})
export class DrawerMenuComponent {
  isDrawerShow = true;

  handleSignOut() {
    localStorage.removeItem('token');
    window.location.reload();
  }

  handleCancel() {
    this.isDrawerShow = false;
  }
}
