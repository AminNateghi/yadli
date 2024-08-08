import { Component, OnInit } from '@angular/core';
import { FormControl, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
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
  isEditMode = false;
  fuelId = '';
  vehicleId = '';
  form: UntypedFormGroup = new UntypedFormGroup({});
  fuelType: KeyValue<string, string>[] = [];

  constructor(
    private formBuilder: UntypedFormBuilder,
    private sharedService: SharedService,
    private notify: ToastrService,
    private router: Router,
    private activeRoute: ActivatedRoute,
    private vehicleService: VehicleService,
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
    });
  }

  saveClick() {
    if (!this.form.valid) {
      this.notify.warning(this.translocoService.translate('app.fillAllItem'));
      return;
    }

    // this.vehicleService.create(this.form.value).subscribe(result => {
    //   if (!result) return;
    //   if (result && result.success) {
    //     this.notify.success('Vehicle added.');
    //     this.router.navigate(['']);
    //   } else if (result && !result.success) {
    //     this.notify.error(result.message);
    //   }
    // });
  }
}
