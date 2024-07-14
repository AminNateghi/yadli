import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';
import { AuthService } from '../../../shared/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {
  form: UntypedFormGroup = new UntypedFormGroup({});

  constructor(
    private router: Router,
    private notify: ToastrService,
    private spinner: NgxSpinnerService,
    private authService: AuthService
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
      this.notify.error('Fill all items.');
      return;
    }

    this.spinner.show();
    this.authService
      .login({
        email: this.form.controls['userName'].value.trim(),
        password: this.form.controls['password'].value,
      })
      .subscribe({
        next: result => {
          if (result.accessToken) {
            localStorage.setItem('token', result.accessToken);
            this.router.navigate(['home']);
          } else {
            localStorage.removeItem('token');
            this.notify.info('Email or password not found.');
          }
        },
        error: () => {
          localStorage.removeItem('token');
          this.notify.info('Email or password not found!');
        },
      })
      .add(() => {
        this.spinner.hide();
      });
  }

  registerClick() {
    this.router.navigate(['register']);
  }
}
