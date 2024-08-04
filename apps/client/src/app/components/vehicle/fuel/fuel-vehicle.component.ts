import { Component, OnInit } from '@angular/core';
import { FormControl, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

import { KeyValue } from '@angular/common';
import { SharedService } from '../../../shared/services/shared.service';
import { VehicleService } from '../../../shared/services/vehicle.service';
import { TranslocoService } from '@jsverse/transloco';

@Component({
  selector: 'app-add-fuel-vehicle',
  templateUrl: './fuel-vehicle.component.html',
  styleUrls: ['./fuel-vehicle.component.scss'],
})
export class FuelVehicleComponent implements OnInit {
  form: UntypedFormGroup = new UntypedFormGroup({});
  fuelType: KeyValue<string, string>[] = [];

  constructor(
    private formBuilder: UntypedFormBuilder,
    private sharedService: SharedService,
    private notify: ToastrService,
    private router: Router,
    private vehicleService: VehicleService,
    private translocoService: TranslocoService
  ) {}

  ngOnInit(): void {
    this.sharedService.toolbarState.next({ title: 'Add vehicle' });
    this.initFields();
  }

  initFields() {
    this.form = this.formBuilder.group({
      name: new FormControl('', Validators.required),
      brandName: new FormControl(),
      modelName: new FormControl(),
      year: new FormControl(),
      fuelType: new FormControl(),
      licenseNo: new FormControl(),
      vin: new FormControl(),
      description: new FormControl(),
    });

    this.fuelType.push({ key: 'Other', value: this.translocoService.translate('app.fuelType-other') });
    this.fuelType.push({ key: 'Petrol', value: this.translocoService.translate('app.fuelType-petrol') });
    this.fuelType.push({ key: 'Electric', value: this.translocoService.translate('app.fuelType-electric') });
    this.fuelType.push({ key: 'Diesel', value: this.translocoService.translate('app.fuelType-diesel') });
    this.fuelType.push({ key: 'Gaseous', value: this.translocoService.translate('app.fuelType-gaseous') });
    this.fuelType.push({ key: 'Hybrid', value: this.translocoService.translate('app.fuelType-hybrid') });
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
