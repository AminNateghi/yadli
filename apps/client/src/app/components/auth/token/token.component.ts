import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';
import { AuthenticationService } from '../../../shared/services/authentication.service';
import { TranslocoService } from '@jsverse/transloco';
import { UserService } from '../../../shared/services/user.service';
import { AuthService } from '../../../shared/services/auth.service';

@Component({
  selector: 'app-token',
  templateUrl: './token.component.html',
  styleUrls: ['./token.component.scss'],
})
export class TokenComponent implements OnInit {
  resendToken = false;
  email = '';
  form: UntypedFormGroup = new UntypedFormGroup({});

  constructor(
    private router: Router,
    private activeRoute: ActivatedRoute,
    private notify: ToastrService,
    private spinner: NgxSpinnerService,
    private authService: AuthenticationService,
    private userService: UserService,
    private sharedService: AuthService,
    private translocoService: TranslocoService
  ) {}

  ngOnInit(): void {
    this.initField();

    this.email = btoa(this.activeRoute.snapshot.queryParams['email']);
  }

  initField() {
    this.form = new UntypedFormGroup({
      code: new UntypedFormControl('', Validators.required),
    });
  }

  loginClick() {
    if (!this.form.valid) {
      this.notify.warning(this.translocoService.translate('app.fillAllItem'));
      return;
    }

    this.spinner.show();

    this.authService
      .verifyCode({
        email: String(this.form.controls['userName'].value).toLowerCase().trim(),
        code: this.form.controls['code'].value,
      })
      .subscribe({
        next: result => {
          if (result.success) {
            this.userService.view().subscribe();
            this.router.navigate(['home']);
          } else {
            // first remove saved data in localStorage
            this.sharedService.logout();

            const res = Number(result);
            if (res == 404) this.notify.info(this.translocoService.translate('app.userNotFound'));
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
