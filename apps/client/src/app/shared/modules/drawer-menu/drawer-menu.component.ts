import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-drawer-menu',
  templateUrl: './drawer-menu.component.html',
  styleUrls: ['./drawer-menu.component.scss'],
})
export class DrawerMenuComponent {
  isHomePage = false;

  constructor(private router: Router) {
    const page = this.router.url;
    this.isHomePage = page.includes('/home');
  }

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

  handleHomePage() {
    this.router.navigate(['home']);
  }
}
