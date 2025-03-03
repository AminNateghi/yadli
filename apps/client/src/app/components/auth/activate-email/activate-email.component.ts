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
export class ActivateEmailComponent implements AfterViewInit {
  token = '';
  isMessage = false;
  isFail = false;
  message = '';
  isLoading = false;

  constructor(
    private router: Router,
    private activeRoute: ActivatedRoute,
    private authService: AuthenticationService,
    private translocoService: TranslocoService
  ) {}

  ngAfterViewInit(): void {
    if (this.token === '' || this.token === undefined) {
      this.message = this.translocoService.translate('tokenNotFound');
      this.isMessage = true;
      this.isFail = true;
    } else {
      // call service
      this.isLoading = true;
      this.authService.activateEmail({ token: this.token }).subscribe({
        next: result => {
          this.isLoading = false;
          if (result === 200) {
            this.isMessage = true;
            this.message = this.translocoService.translate('activateEmail.emailActivated');
          }else{
            this.isMessage = true;
            this.isFail = true;
            this.message = this.translocoService.translate('activateEmail.errorOccurred');
          }
        },
        error: () => {
          this.isLoading = false;
          this.isMessage = true;
          this.isFail = true;
          this.message = this.translocoService.translate('activateEmail.errorOccurred');
        },
      });
    }
  }

  ngOnInit(): void {
    this.token = this.activeRoute.snapshot.queryParams['token'];
  }

  loginClick() {
    this.router.navigate(['login']);
  }
}
