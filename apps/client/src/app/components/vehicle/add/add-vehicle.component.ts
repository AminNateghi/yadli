import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

import { KeyValue } from '@angular/common';
import { SharedService } from '../../../shared/services/shared.service';
import { VehicleService } from '../../../shared/services/vehicle.service';
import { TranslocoService } from '@jsverse/transloco';

@Component({
  selector: 'app-add-vehicle',
  templateUrl: './add-vehicle.component.html',
  styleUrls: ['./add-vehicle.component.scss'],
})
export class AddVehicleComponent implements OnInit {
  form: UntypedFormGroup = new UntypedFormGroup({});
  fuelType: KeyValue<string, string>[] = [];

  constructor(
    private formBuilder: UntypedFormBuilder,
    private sharedService: SharedService,
    private notify: ToastrService,
    private router: Router,
    private vehicleService: VehicleService,
    private translateService: TranslocoService
  ) {}

  ngOnInit(): void {
    this.sharedService.toolbarState.next({ title: 'Add vehicle' });
    this.initFields();
  }

  initFields() {
    this.form = this.formBuilder.group({
      name: ['', Validators.required],
      brandName: [],
      modelName: [],
      year: [],
      fuelType: [],
      licenseNo: [],
      vin: [],
      description: [],
    });

    this.fuelType.push({ key: '0', value: this.translateService.translate('app.fuelType-other') });
    this.fuelType.push({ key: '1', value: this.translateService.translate('app.fuelType-petrol') });
    this.fuelType.push({ key: '2', value: this.translateService.translate('app.fuelType-electric') });
    this.fuelType.push({ key: '3', value: this.translateService.translate('app.fuelType-diesel') });
    this.fuelType.push({ key: '4', value: this.translateService.translate('app.fuelType-gaseous') });
    this.fuelType.push({ key: '5', value: this.translateService.translate('app.fuelType-hybrid') });
  }

  saveClick() {
    if (!this.form.valid) {
      this.notify.warning('Please set name.');
      return;
    }

    this.vehicleService.create(this.form.value).subscribe(result => {
      // if (!result) return;
      // if (result && result.success) {
      //   this.notify.success('Vehicle added.');
      //   this.router.navigate(['']);
      // } else if (result && !result.success) {
      //   this.notify.error(result.message);
      // }
    });
  }
}
