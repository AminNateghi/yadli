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
            this.currentVehicle = {
              id: String(result.data?.vehicle?.id),
              name: String(result.data?.vehicle?.name),
              brandName: String(result.data?.vehicle?.brandName),
            };
          }
        }
      },
    });
  }

  handleEdit(id: string) {
    this.router.navigate(['/vehicle/fuel'], { queryParams: { id, vehicleId: this.currentVehicle.id } });
  }
}
