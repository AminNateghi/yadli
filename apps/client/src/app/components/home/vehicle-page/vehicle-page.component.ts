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
    private translocoService: TranslocoService
  ) {
    effect(() => {
      this.currentVehicleId = this.sharedService.selectedVehicle()?.id;
    });
  }

  handleFuel() {
    this.router.navigate(['/vehicle/fuel'], { queryParams: { vehicleId: this.currentVehicleId } });
  }
}
