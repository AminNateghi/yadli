import { AfterViewInit, Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthenticationService } from '../../../shared/services/authentication.service';
import { TranslocoService } from '@jsverse/transloco';
import { HttpStatus } from '@nestjs/common';

@Component({
  selector: 'app-activate-email',
  templateUrl: './activate-email.component.html',
  styleUrls: ['./activate-email.component.scss'],
})
export class ActivateEmailComponent implements OnInit {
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

  ngOnInit(): void {
    this.token = this.activeRoute.snapshot.queryParams['token'];

    if (this.token === '' || this.token === undefined) {
      this.message = this.translocoService.translate('tokenNotFound');
      this.isMessage = true;
    } else {
      // call service
      this.isLoading = true;
      this.authService.activateEmail({ token: this.token }).subscribe({
        next: result => {
          console.log(result);

          this.isLoading = false;
          if (result === 200) {
            this.isMessage = true;
            this.message = this.translocoService.translate('activateEmail.emailActivated');
          }
        },
        error: () => {
          this.isLoading = false;
          this.isMessage = true;
          this.message = this.translocoService.translate('activateEmail.errorOccurred');
        },
      });
    }
  }

  loginClick() {
    this.router.navigate(['login']);
  }
}
