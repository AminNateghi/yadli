import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';
import { AuthenticationService } from '../../../shared/services/authentication.service';
import { TranslocoService } from '@jsverse/transloco';
import { UserService } from '../../../shared/services/user.service';
import { SharedService } from '../../../shared/services/shared.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {
  resendEmailActivation = false;
  form: UntypedFormGroup = new UntypedFormGroup({});

  constructor(
    private router: Router,
    private notify: ToastrService,
    private spinner: NgxSpinnerService,
    private authService: AuthenticationService,
    private userService: UserService,
    private sharedService: SharedService,
    private translocoService: TranslocoService
  ) {}

  ngOnInit(): void {
    this.initField();
  }

  initField() {
    this.form = new UntypedFormGroup({
      userName: new UntypedFormControl('', Validators.required),
      password: new UntypedFormControl('', Validators.required),
    });
  }

  loginClick() {
    if (!this.form.valid) {
      this.notify.warning(this.translocoService.translate('app.fillAllItem'));
      return;
    }

    this.spinner.show();

    this.authService
      .login({
        email: String(this.form.controls['userName'].value).toLowerCase().trim(),
        password: this.form.controls['password'].value,
      })
      .subscribe({
        next: result => {
          if (result.accessToken) {
            this.userService.view().subscribe();
            this.router.navigate(['home']);
          } else {
            // first remove saved data in localStorage
            this.sharedService.removeUser();
            this.sharedService.removeToken();

            const res = Number(result);
            if (res == 404) this.notify.info(this.translocoService.translate('app.userNotFound'));
            else if (res == 403) this.notify.info(this.translocoService.translate('app.userForbidden'));
            else if (res == 406) {
              this.notify.info(this.translocoService.translate('app.userNotAcceptable'));
              this.resendEmailActivation = true;
            } else if (res == 422) this.notify.info(this.translocoService.translate('app.userUnprocessableEntity'));
            else this.notify.info(this.translocoService.translate('app.userNotFound'));
          }
        },
        error: () => {
          this.sharedService.removeUser();
          this.sharedService.removeToken();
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

  resendActivationEmailClick() {
    this.authService.resendActivationEmail({ email: this.form.controls['userName'].value }).subscribe({
      next: () => {
        this.notify.success(this.translocoService.translate('resendActivationEmail'));
      },
    });
  }
}
