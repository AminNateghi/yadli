import { Component, Input, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';
import { AuthenticationService } from '../../../shared/services/authentication.service';
import { TranslocoService } from '@jsverse/transloco';
import { AuthService } from '../../../shared/services/auth.service';
import { ITokens } from '@yadli/domain';

@Component({
  selector: 'app-token',
  templateUrl: './token.component.html',
  styleUrls: ['./token.component.scss'],
})
export class TokenComponent implements OnInit {
  @Input() email = '';

  timerLeft = 60;
  retryCount = 0;
  resendToken = false;
  form: UntypedFormGroup = new UntypedFormGroup({});

  constructor(
    private router: Router,
    private notify: ToastrService,
    private spinner: NgxSpinnerService,
    private authService: AuthenticationService,
    private sharedService: AuthService,
    private translocoService: TranslocoService
  ) {}

  ngOnInit(): void {
    this.initField();
    this.startTimer();
  }

  initField() {
    this.form = new UntypedFormGroup({
      code: new UntypedFormControl('', Validators.required),
    });
  }

  startTimer(): void {
    const interval = setInterval(() => {
      this.timerLeft--;

      if (this.timerLeft === 1) {
        this.resendToken = true;
      }

      if (this.timerLeft <= 0) {
        clearInterval(interval);
      }
    }, 1000);
  }

  loginClick() {
    if (!this.form.valid) {
      this.notify.warning(this.translocoService.translate('app.fillAllItem'));
      return;
    }

    this.spinner.show();

    this.authService
      .verifyCode({
        email: this.email,
        code: this.form.controls['code'].value,
      })
      .subscribe({
        next: result => {
          if ((result as ITokens).accessToken) {
            this.sharedService.setTokens(result as ITokens);
            // this.userService.view().subscribe();
            this.router.navigate(['home']);
          } else {
            this.retryCount += 1;

            if (this.retryCount > 4) {
              this.notify.info(this.translocoService.translate('app.userNotFound'));
              this.sharedService.logout();
              window.location.reload();
            }
            const res = Number(result);
            if (res == 401) this.notify.info(this.translocoService.translate('app.userNotFound'));
            else if (res == 403) this.notify.info(this.translocoService.translate('app.userForbidden'));
            else this.notify.info(this.translocoService.translate('app.userNotFound'));
          }
        },
        error: () => {
          this.sharedService.logout();
          this.notify.info(this.translocoService.translate('app.userNotFound'));
        },
      })
      .add(() => {
        this.spinner.hide();
      });
  }

  registerClick() {
    this.router.navigate(['register']);
  }

  resendEmailCodeClick() {
    this.authService.login({ email: this.email }).subscribe({
      next: () => {
        this.notify.success(this.translocoService.translate('resendActivationEmail'));
      },
    });
  }
}
