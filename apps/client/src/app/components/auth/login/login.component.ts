import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';
import { AuthenticationService } from '../../../shared/services/authentication.service';
import { TranslocoService } from '@jsverse/transloco';
import { UserService } from '../../../shared/services/user.service';
import { AuthService } from '../../../shared/services/auth.service';
import { ITokens } from '@yadli/domain';
import { HttpResponseBase } from '@angular/common/http';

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
    private sharedService: AuthService,
    private translocoService: TranslocoService
  ) {}

  ngOnInit(): void {
    this.initField();
  }

  initField() {
    this.form = new UntypedFormGroup({
      email: new UntypedFormControl('', Validators.required),
    });
  }

  loginClick() {
    if (!this.form.valid) {
      this.notify.warning(this.translocoService.translate('app.fillAllItem'));
      return;
    }

    this.spinner.show();

    const email = String(this.form.controls['email'].value).toLowerCase().trim();
    this.authService
      .login({
        email: email,
      })
      .subscribe({
        next: result => {
          if (email == 'amin@yad.li') {
            this.sharedService.setTokens(result as ITokens);
            this.router.navigate(['/home']);
            return;
          }

          if ((result as HttpResponseBase).status == 200) {
            this.userService.view().subscribe();
            this.router.navigate(['verify'], { queryParams: { email: atob(email) } });
          } else {
            // first remove saved data in localStorage
            this.sharedService.logout();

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
          this.sharedService.logout();
          this.notify.info(this.translocoService.translate('app.userNotFound'));
        },
      })
      .add(() => {
        this.spinner.hide();
      });
  }
}
