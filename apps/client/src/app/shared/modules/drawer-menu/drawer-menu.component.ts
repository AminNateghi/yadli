import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { SharedService } from '../../services/shared.service';

@Component({
  selector: 'app-drawer-menu',
  templateUrl: './drawer-menu.component.html',
  styleUrls: ['./drawer-menu.component.scss'],
})
export class DrawerMenuComponent {
  isHomePage = false;

  constructor(private router: Router, private sharedService: SharedService) {
    const page = this.router.url;
    this.isHomePage = page.includes('/home');
  }

  handleSignOut() {
    this.sharedService.removeUser();
    this.sharedService.removeToken();
    this.router.navigate(['/login']);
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
