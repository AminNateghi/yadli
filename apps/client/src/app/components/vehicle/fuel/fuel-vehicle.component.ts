import { Component, OnInit } from '@angular/core';
import { FormControl, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

import { KeyValue } from '@angular/common';
import { SharedService } from '../../../shared/services/shared.service';
import { VehicleService } from '../../../shared/services/vehicle.service';
import { TranslocoService } from '@jsverse/transloco';
import { FuelService } from '../../../shared/services/fuel.service';

@Component({
  selector: 'app-add-fuel-vehicle',
  templateUrl: './fuel-vehicle.component.html',
  styleUrls: ['./fuel-vehicle.component.scss'],
})
export class FuelVehicleComponent implements OnInit {
  isEditMode = false;
  fuelId = '';
  vehicleId = '';
  form: UntypedFormGroup = new UntypedFormGroup({});
  fuelType: KeyValue<string, string>[] = [];

  dateValue = new FormControl();


  constructor(
    private formBuilder: UntypedFormBuilder,
    private sharedService: SharedService,
    private toastService: ToastrService,
    private router: Router,
    private activeRoute: ActivatedRoute,
    private fuelService: FuelService,
    private translocoService: TranslocoService
  ) {}

  ngOnInit(): void {
    this.sharedService.toolbarState.next({
      title: this.translocoService.translate(
        this.isEditMode ? 'vehicleFuel.navbarTitleUpdate' : 'vehicleFuel.navbarTitleUpdate'
      ),
    });

    this.fuelId = this.activeRoute.snapshot.queryParams['id'];
    this.vehicleId = this.activeRoute.snapshot.queryParams['vehicleId'];
    this.isEditMode = Boolean(this.fuelId);

    this.initFields();
  }

  initFields() {
    this.form = this.formBuilder.group({
      odometer: new FormControl('', Validators.required),
      liters: new FormControl(),
      price: new FormControl(),
      totalCost: new FormControl(),
      note: new FormControl(),
      dateTime: new FormControl(new Date()),
    });
  }

  saveClick() {
    if (!this.form.valid) {
      this.toastService.warning(this.translocoService.translate('app.fillAllItem'));
      return;
    }

    this.fuelService.create({ fuel: { ...this.form.value }, vehicleId: this.vehicleId }).subscribe(result => {
      if (result) {
        if (result.success) {
          this.toastService.success(this.translocoService.translate('app.toastDone'));
          this.router.navigate(['/vehicle/home']);
        } else {
          this.toastService.success(this.translocoService.translate('app.toastError'));
        }
      }
    });
  }

  vv(ss: any) {
    console.log(ss);
  }
}
