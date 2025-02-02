import { AfterViewInit, Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthenticationService } from '../../../shared/services/authentication.service';
import { TranslocoService } from '@jsverse/transloco';

@Component({
  selector: 'app-activate-email',
  templateUrl: './activate-email.component.html',
  styleUrls: ['./activate-email.component.scss'],
})
export class ActivateEmailComponent implements AfterViewInit {
  token = '';
  isMessage = false;
  message = '';
  isLoading = false;

  constructor(
    private router: Router,
    private activeRoute: ActivatedRoute,
    private authService: AuthenticationService,
    private translocoService: TranslocoService
  ) {}

  ngAfterViewInit(): void {
    this.token = this.activeRoute.snapshot.queryParams['token'];

    if (this.token === '') {
      this.message = this.translocoService.translate('tokenNotFound');
      this.isMessage = true;
    } else {
      // call service
      this.isLoading = true;
      this.authService.activateEmail({ token: this.token }).subscribe({
        next: result => {
          if (result.ok) {
            this.isMessage = true;
            this.message = this.translocoService.translate('emailActivated');
          }
        },
        error: () => {
          this.isMessage = true;
          this.message = this.translocoService.translate('errorOccurred');
        },
      });
    }
  }

  loginClick() {
    this.router.navigate(['login']);
  }
}
