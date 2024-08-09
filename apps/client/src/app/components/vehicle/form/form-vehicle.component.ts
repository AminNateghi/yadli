import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

import { KeyValue } from '@angular/common';
import { SharedService } from '../../../shared/services/shared.service';
import { VehicleService } from '../../../shared/services/vehicle.service';
import { TranslocoService } from '@jsverse/transloco';
import { IVehicleUpdate } from '@yadli/domain';

@Component({
  selector: 'app-form-vehicle',
  templateUrl: './form-vehicle.component.html',
  styleUrls: ['./form-vehicle.component.scss'],
})
export class FormVehicleComponent implements OnInit {
  isEditMode = false;
  vehicleId = '';
  form: FormGroup = new FormGroup({});
  fuelType: KeyValue<string, string>[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private sharedService: SharedService,
    private toastService: ToastrService,
    private activeRoute: ActivatedRoute,
    private router: Router,
    private vehicleService: VehicleService,
    private translocoService: TranslocoService
  ) {}

  ngOnInit(): void {
    this.sharedService.toolbarState.next({
      title: this.translocoService.translate(
        this.isEditMode ? 'vehicleForm.navbarTitleUpdate' : 'vehicleForm.navbarTitleCreate'
      ),
    });

    this.vehicleId = this.activeRoute.snapshot.queryParams['id'];
    this.isEditMode = Boolean(this.vehicleId);

    this.initFields();
    this.initEdit();
  }

  initFields() {
    this.form = this.formBuilder.group({
      name: new FormControl('', Validators.required),
      brandName: new FormControl(),
      modelName: new FormControl(),
      year: new FormControl(),
      fuelType: new FormControl(),
      tankCapacity: new FormControl(),
      licenseNo: new FormControl(),
      vin: new FormControl(),
      note: new FormControl(),
    });

    this.fuelType.push({ key: 'Other', value: this.translocoService.translate('app.fuelType-other') });
    this.fuelType.push({ key: 'Petrol', value: this.translocoService.translate('app.fuelType-petrol') });
    this.fuelType.push({ key: 'Electric', value: this.translocoService.translate('app.fuelType-electric') });
    this.fuelType.push({ key: 'Diesel', value: this.translocoService.translate('app.fuelType-diesel') });
    this.fuelType.push({ key: 'Gaseous', value: this.translocoService.translate('app.fuelType-gaseous') });
    this.fuelType.push({ key: 'Hybrid', value: this.translocoService.translate('app.fuelType-hybrid') });
  }

  initEdit() {
    if (this.isEditMode) {
      this.vehicleService.getById({ id: this.vehicleId }).subscribe({
        next: result => {
          if (result.success) {
            this.form.setValue({
              name: result.data?.name,
              brandName: result.data?.brandName,
              modelName: result.data?.modelName,
              year: result.data?.year,
              fuelType: result.data?.fuelType,
              tankCapacity: result.data?.tankCapacity,
              licenseNo: result.data?.licenseNo,
              vin: result.data?.vin,
              note: result.data?.note,
            });
          }
        },
      });
    }
  }

  saveClick() {
    if (!this.form.valid) {
      this.toastService.warning(this.translocoService.translate('app.fillAllItem'));
      return;
    }

    if (this.isEditMode) {
      const payload: IVehicleUpdate = { ...this.form.value, id: this.vehicleId };
      this.vehicleService.update(payload).subscribe(result => {
        if (result) {
          if (result.success) {
            this.toastService.success(this.translocoService.translate('app.toastUpdate'));
            this.router.navigate(['/home/vehicles']);
          } else {
            this.toastService.success(this.translocoService.translate('app.toastError'));
          }
        }
      });
    } else {
      this.vehicleService.create(this.form.value).subscribe(result => {
        if (result) {
          if (result.success) {
            this.toastService.success(this.translocoService.translate('app.toastDone'));
            this.router.navigate(['/home/vehicles']);
          } else {
            this.toastService.success(this.translocoService.translate('app.toastError'));
          }
        }
      });
    }
  }
}
