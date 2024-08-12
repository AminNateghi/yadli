import { Component } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { KeyValue } from '@angular/common';
import { TranslocoService } from '@jsverse/transloco';
import { IResponseHistory, IResponseUser, IResponseUserVehicles, IUser } from '@yadli/domain';
import { HistoryService } from '../../../shared/services/history.service';
import { UserService } from '../../../shared/services/user.service';

@Component({
  selector: 'app-statics-page',
  templateUrl: './statics-page.component.html',
  styleUrls: ['./statics-page.component.scss'],
})
export class StaticsPageComponent {
  form: UntypedFormGroup = new UntypedFormGroup({});
  fuelType: KeyValue<string, string>[] = [];
  currentVehicle: IResponseUserVehicles = { id: '', brandName: '', name: '' };

  userData: IResponseUser = {
    displayName: '',
    firstName: '',
    lastName: '',
    email: '',
    mobile: '',
    createdAt: new Date(),
  };
  data: IResponseHistory = {
    vehicle: null,
    histories: [],
  };

  constructor(
    private notify: ToastrService,
    private router: Router,
    private userService: UserService,
    private historyService: HistoryService,
    private translocoService: TranslocoService
  ) {
    this.initData();
  }

  initData() {
    this.userService.info().subscribe({
      next: result => {
        if (result) {
          if (result.success && result.data) {
            this.userData = result.data;
          }
        }
      },
    });

    this.historyService.list().subscribe({
      next: result => {
        if (result) {
          if (result.success && result.data) {
            this.data = result.data;
          }
        }
      },
    });
  }

  handleSelectedVehicle(vehicle: IResponseUserVehicles) {
    this.currentVehicle = vehicle;
  }

  saveClick() {
    if (!this.form.valid) {
      this.notify.warning(this.translocoService.translate('app.fillAllItem'));
      return;
    }

    // this.vehicleService.create(this.form.value).subscribe(result => {
    //   if (!result) return;
    //   if (result && result.success) {
    //     this.notify.success('Vehicle added.');
    //     this.router.navigate(['']);
    //   } else if (result && !result.success) {
    //     this.notify.error(result.message);
    //   }
    // });
  }

  handleFuel() {
    this.router.navigate(['/vehicle/fuel'], { queryParams: { vehicleId: this.currentVehicle.id } });
  }
}
