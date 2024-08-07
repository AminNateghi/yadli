import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-drawer-menu',
  templateUrl: './drawer-menu.component.html',
  styleUrls: ['./drawer-menu.component.scss'],
})
export class DrawerMenuComponent {
  constructor(private router: Router) {}

  handleSignOut() {
    localStorage.removeItem('token');
    window.location.reload();
  }

  handleProfile() {
    this.router.navigate(['profile/view']);
  }

  handleVehicles() {
    this.router.navigate(['vehicle/list']);
  }
}
