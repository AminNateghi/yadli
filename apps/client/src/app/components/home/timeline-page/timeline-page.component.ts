import { Component, effect } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';
import { IResponseHistory, IResponseUser, IResponseUserVehicles } from '@yadli/domain';
import { HistoryService } from '../../../shared/services/history.service';
import { UserService } from '../../../shared/services/user.service';
import { SharedService } from '../../../shared/services/shared.service';
import { AuthenticationService } from '../../../shared/services/authentication.service';

@Component({
  selector: 'app-timeline-page',
  templateUrl: './timeline-page.component.html',
  styleUrls: ['./timeline-page.component.scss'],
})
export class TimelinePageComponent {
  isLoading = false;
  form: UntypedFormGroup = new UntypedFormGroup({});
  userVehicles: IResponseUserVehicles[] = [];
  currentVehicleId = '';

  userData: IResponseUser | undefined;
  data: IResponseHistory = {
    vehicle: null,
    histories: [],
  };

  constructor(
    private router: Router,
    private userService: UserService,
    private historyService: HistoryService,
    private sharedService: SharedService,
    private translocoService: TranslocoService
  ) {
    effect(() => {
      this.currentVehicleId = this.sharedService.selectedVehicle()?.id;
      this.userVehicles = this.sharedService.userVehicles();
      this.initData();
    });
  }

  initData() {
    this.isLoading = true;
    this.userData = this.sharedService.getUser() ?? undefined;

    this.historyService
      .list({ vehicleId: this.currentVehicleId })
      .subscribe({
        next: result => {
          this.data = result;
        },
      })
      .add(() => {
        this.isLoading = false;
      });
  }

  handleEditFuel(id: string) {
    this.router.navigate(['/vehicle/fuel'], { queryParams: { id, vehicleId: this.currentVehicleId } });
  }

  handleEditExpense(id: string) {
    this.router.navigate(['/vehicle/expense'], { queryParams: { id, vehicleId: this.currentVehicleId } });
  }

  handleEditService(id: string) {
    this.router.navigate(['/vehicle/service'], { queryParams: { id, vehicleId: this.currentVehicleId } });
  }
}
