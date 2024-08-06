import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';
import { SharedService } from '../../services/shared.service';

@Component({
  selector: 'app-ui-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
})
export class UiNavbarComponent {
  title = '';

  constructor(
    private router: Router,
    private translocoService: TranslocoService,
    private sharedService: SharedService
  ) {
    const url = this.router.url;
    if (url.includes('home')) {
      this.title = this.translocoService.translate('app.name');
    } else {
      this.sharedService.toolbarState.subscribe(result => {
        setTimeout(() => {
          this.title = result.title;
        }, 50);
      });
    }
  }
}
