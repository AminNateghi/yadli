import { Component, effect } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { KeyValue } from '@angular/common';
import { TranslocoService } from '@jsverse/transloco';
import { IResponseUserVehicles } from '@yadli/domain';
import { SharedService } from '../../../shared/services/shared.service';

@Component({
  selector: 'app-vehicle-page',
  templateUrl: './vehicle-page.component.html',
  styleUrls: ['./vehicle-page.component.scss'],
})
export class VehiclePageComponent {
  form: UntypedFormGroup = new UntypedFormGroup({});
  fuelType: KeyValue<string, string>[] = [];
  userVehicles: IResponseUserVehicles[] = [];
  currentVehicleId = '';

  constructor(
    private router: Router,
    private sharedService: SharedService,
  ) {
    effect(() => {
      this.currentVehicleId = this.sharedService.selectedVehicle()?.id;
      this.userVehicles = this.sharedService.userVehicles();
    });
  }

  handleFuel() {
    this.router.navigate(['/vehicle/fuel'], { queryParams: { vehicleId: this.currentVehicleId } });
  }

  handleExpense() {
    this.router.navigate(['/vehicle/expense'], { queryParams: { vehicleId: this.currentVehicleId } });
  }

  handleService() {
    this.router.navigate(['/vehicle/service'], { queryParams: { vehicleId: this.currentVehicleId } });
  }
}
