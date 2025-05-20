import { Component, effect } from '@angular/core';
import { Router } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';
import { SharedService } from '../../services/shared.service';

@Component({
  selector: 'app-ui-navbar-form',
  templateUrl: './navbar-form.component.html',
  styleUrls: ['./navbar-form.component.scss'],
})
export class UiNavbarFormComponent {
  title = '';

  constructor(
    private router: Router,
    private translocoService: TranslocoService,
    private sharedService: SharedService
  ) {
    const url = this.router.url;
    if (url.includes('home')) {
      this.title = this.translocoService.translate('app.name');
    }

    effect(() => {
      this.title = this.sharedService.toolbarTitle();
    });
  }

  handleBack() {
    window.history.back();
  }
}
