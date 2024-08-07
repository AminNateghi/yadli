import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { SharedService } from '../../../shared/services/shared.service';
import { UserService } from '../../../shared/services/user.service';
import { TranslocoService } from '@jsverse/transloco';

@Component({
  selector: 'app-edit-profile',
  templateUrl: './edit-profile.component.html',
  styleUrls: ['./edit-profile.component.scss'],
})
export class EditProfileComponent implements OnInit {
  form: FormGroup = new FormGroup({});

  constructor(
    private formBuilder: FormBuilder,
    private toastService: ToastrService,
    private sharedService: SharedService,
    private router: Router,
    private userService: UserService,
    private translocoService: TranslocoService
  ) {}

  ngOnInit(): void {
    this.sharedService.toolbarState.next({ title: this.translocoService.translate('profile.navbarTitle') });
    this.initFields();
    this.initEdit();
  }

  initFields() {
    this.form = this.formBuilder.group({
      displayName: new FormControl('', [Validators.required]),
      firstName: new FormControl('', [Validators.required]),
      lastName: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.required]),
      mobile: new FormControl(''),
    });
  }

  initEdit() {
    this.userService.info().subscribe(result => {
      if (!result) return;
      if (result.success && result.data) {
        this.form.patchValue(result.data);
      }
    });
  }

  saveClick() {
    if (!this.form.valid) {
      this.toastService.warning(this.translocoService.translate('app.fillAllItem'));
      return;
    }

    this.userService.update(this.form.value).subscribe(result => {
      if (result.success) {
        this.toastService.success(this.translocoService.translate('app.toastUpdate'));
        this.router.navigate(['']);
      } else {
        this.toastService.error(this.translocoService.translate('app.toastError'));
      }
    });
  }

  changePasswordClick() {
    this.router.navigate(['profile/change-password']);
  }
}
