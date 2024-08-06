import { Component, OnInit } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { KeyValue } from '@angular/common';
import { VehicleService } from '../../../shared/services/vehicle.service';
import { TranslocoService } from '@jsverse/transloco';
import { IResponseUserVehicles } from '@yadli/domain';

@Component({
  selector: 'app-home-vehicle',
  templateUrl: './home-vehicle.component.html',
  styleUrls: ['./home-vehicle.component.scss'],
})
export class HomeVehicleComponent {
  form: UntypedFormGroup = new UntypedFormGroup({});
  fuelType: KeyValue<string, string>[] = [];

  constructor(
    private notify: ToastrService,
    private router: Router,
    private vehicleService: VehicleService,
    private translocoService: TranslocoService
  ) {}

  handleSelectedVehicle(vehicle: IResponseUserVehicles) {
    console.log(vehicle);
  }

  saveClick() {
    if (!this.form.valid) {
      this.notify.warning(this.translocoService.translate('app.fillAllItem'));
      return;
    }

    this.vehicleService.create(this.form.value).subscribe(result => {
      if (!result) return;
      if (result && result.success) {
        this.notify.success('Vehicle added.');
        this.router.navigate(['']);
      } else if (result && !result.success) {
        this.notify.error(result.message);
      }
    });
  }
}
