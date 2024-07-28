import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-ui-navbar-bottom',
  templateUrl: './navbar-bottom.component.html',
  styleUrls: ['./navbar-bottom.component.scss'],
})
export class UiNavbarBottomComponent {
  constructor(private router: Router) {}

  activePage(pageName: string) {
    const page = this.router.url;
    if (page == pageName) return 'active';
    else return '';
  }

  gotoClick(path: string[]) {
    this.router.navigate(path);
  }
}
