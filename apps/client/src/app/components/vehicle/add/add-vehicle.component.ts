import { Component, OnInit } from '@angular/core';
import {
  UntypedFormBuilder,
  UntypedFormGroup,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

import { KeyValue } from '@angular/common';
import { SharedService } from '../../../shared/services/shared.service';
import { VehicleService } from '../../../shared/services/vehicle.service';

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
    private vehicleService: VehicleService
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

    this.fuelType.push({ key: '0', value: 'Other' });
    this.fuelType.push({ key: '1', value: 'Petrol' });
    this.fuelType.push({ key: '2', value: 'Electric' });
    this.fuelType.push({ key: '3', value: 'Diesel' });
    this.fuelType.push({ key: '4', value: 'Gaseous' });
    this.fuelType.push({ key: '5', value: 'Hybrid' });
  }

  saveClick() {
    if (!this.form.valid) {
      this.notify.warning('Please set name.');
      return;
    }

    this.vehicleService.create(this.form.value).subscribe((result) => {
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
