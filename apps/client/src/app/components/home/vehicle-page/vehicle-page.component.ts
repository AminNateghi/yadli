import { Component, effect } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { KeyValue } from '@angular/common';
import { TranslocoService } from '@jsverse/transloco';
import { VehicleService } from '../../../shared/services/vehicle.service';
import { SharedService } from '../../../shared/services/shared.service';

@Component({
  selector: 'app-vehicle-page',
  templateUrl: './vehicle-page.component.html',
  styleUrls: ['./vehicle-page.component.scss'],
})
export class VehiclePageComponent {
  form: UntypedFormGroup = new UntypedFormGroup({});
  fuelType: KeyValue<string, string>[] = [];
  currentVehicleId = '';

  constructor(
    private notify: ToastrService,
    private router: Router,
    private sharedService: SharedService,
    private vehicleService: VehicleService,
    private translocoService: TranslocoService
  ) {
    effect(() => {
      this.currentVehicleId = this.sharedService.selectedVehicle()?.id;
    });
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

  handleFuel() {
    this.router.navigate(['/vehicle/fuel'], { queryParams: { vehicleId: this.currentVehicleId } });
  }
}
