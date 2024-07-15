import { Component, OnInit } from '@angular/core';
import {
  UntypedFormControl,
  UntypedFormGroup,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../../shared/services/auth.service';
import { TranslocoService } from '@jsverse/transloco';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss'],
})
export class SignUpComponent implements OnInit {
  form: UntypedFormGroup = new UntypedFormGroup({});

  constructor(
    private router: Router,
    private notify: ToastrService,
    private spinner: NgxSpinnerService,
    private authService: AuthService,
    private translocoService: TranslocoService
  ) {}

  ngOnInit(): void {
    this.initField();
  }

  initField() {
    this.form = new UntypedFormGroup({
      name: new UntypedFormControl('', Validators.required),
      email: new UntypedFormControl('', Validators.required),
      mobile: new UntypedFormControl('', Validators.required),
      password: new UntypedFormControl('', Validators.required),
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
        name: this.form.controls['name'].value.trim(),
        email: this.form.controls['email'].value.trim(),
        mobile: this.form.controls['mobile'].value.trim(),
        password: this.form.controls['password'].value,
      })
      .subscribe((result) => {
        if (result.success) {
          this.notify.success(this.translocoService.translate('app.registerCompleted'));
          this.router.navigate(['home']);
        } else {
          this.notify.info(result.message);
        }
      })
      .add(() => {
        this.spinner.hide();
      });
  }

  loginClick() {
    this.router.navigate(['login']);
  }
}
