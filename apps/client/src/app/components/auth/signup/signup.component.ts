import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { TranslocoService } from '@jsverse/transloco';
import { AuthenticationService } from '../../../shared/services/authentication.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss'],
})
export class SignUpComponent implements OnInit {
  form: FormGroup = new FormGroup({});

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private notify: ToastrService,
    private spinner: NgxSpinnerService,
    private authService: AuthenticationService,
    private translocoService: TranslocoService
  ) {}

  ngOnInit(): void {
    this.initField();
  }

  initField() {
    this.form = this.formBuilder.group({
      firstName: new FormControl('', Validators.required),
      lastName: new FormControl('', Validators.required),
      email: new FormControl('', Validators.required),
      mobile: new FormControl('', Validators.required),
      password: new FormControl('', Validators.required),
    });
  }

  registerClick() {
    if (!this.form?.valid) {
      this.notify.error(this.translocoService.translate('app.fillAllItem'));
      return;
    }

    this.spinner.show();
    this.authService
      .register({
        firstName: this.form.controls['firstName'].value.trim(),
        lastName: this.form.controls['lastName'].value.trim(),
        displayName: this.form.controls['firstName'].value.trim() + ' ' + this.form.controls['lastName'].value.trim(),
        email: String(this.form.controls['email'].value).toLowerCase().trim(),
        mobile: this.form.controls['mobile'].value.trim(),
        password: this.form.controls['password'].value,
      })
      .subscribe({
        next: result => {
          this.spinner.hide();
          if (result) {
            this.notify.success(this.translocoService.translate('app.registerCompleted'));
            this.router.navigate(['home']);
          }
        },
        error: (err: HttpErrorResponse) => {
          if (err.status == 409) {
            this.notify.info(this.translocoService.translate(err.error.message));
          } else {
            this.notify.error('app.toastError');
          }
          this.spinner.hide();
        },
        complete: () => {
          this.spinner.hide();
        },
      });
  }

  loginClick() {
    this.router.navigate(['login']);
  }
}
