import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, ValidatorFn, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { TranslocoService } from '@jsverse/transloco';
import { SharedService } from '../../../shared/services/shared.service';
import { UserService } from '../../../shared/services/user.service';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.scss'],
})
export class ChangePasswordComponent implements OnInit {
  form: FormGroup = new FormGroup({});
  errorMessage = '';

  constructor(
    private formBuilder: FormBuilder,
    private toastService: ToastrService,
    private sharedService: SharedService,
    private router: Router,
    private userService: UserService,
    private translocoService: TranslocoService
  ) {}

  ngOnInit(): void {
    this.sharedService.toolbarTitle.set(this.translocoService.translate('changePassword.navbarTitle'));
    this.initFields();
  }

  initFields() {
    this.form = this.formBuilder.group(
      {
        currentPassword: new FormControl('', [Validators.required]),
        newPassword: new FormControl('', [Validators.required]),
        confirmPassword: new FormControl('', [Validators.required]),
      },
      {
        validators: this.matchValidator('newPassword', 'confirmPassword'),
      }
    );
  }

  matchValidator(controlName: string, matchingControlName: string): ValidatorFn {
    return (abstractControl: AbstractControl) => {
      const control = abstractControl.get(controlName);
      const matchingControl = abstractControl.get(matchingControlName);

      if (matchingControl?.errors && !matchingControl?.errors?.['confirmedValidator']) {
        return null;
      }

      if (control?.value !== matchingControl?.value) {
        const error = { confirmedValidator: this.translocoService.translate('changePassword.errorConfirm') };
        this.errorMessage = error.confirmedValidator;
        return error;
      } else {
        this.errorMessage = '';
        return null;
      }
    };
  }

  saveClick() {
    if (!this.form.valid) {
      this.toastService.warning(this.translocoService.translate('app.fillAllItem'));
      return;
    }

    this.userService.changePassword(this.form.value).subscribe(result => {
      if (result.success) {
        this.toastService.success(this.translocoService.translate('changePassword.changeSuccessfully'));
        this.sharedService.removeUser();
        this.sharedService.removeToken();
        this.router.navigate(['/login']);
      } else if (result.message == '401') {
        this.toastService.error(this.translocoService.translate('changePassword.errorWrongPassword'));
      } else if (result.message == '400') {
        this.toastService.error(this.translocoService.translate('changePassword.errorNeedPassword'));
      } else {
        this.toastService.error(this.translocoService.translate('app.toastError'));
      }
    });
  }

  changePasswordClick() {
    this.router.navigate(['profile/change-password']);
  }
}
