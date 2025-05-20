import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { KeyValue } from '@angular/common';
import { TranslocoService } from '@jsverse/transloco';
import { IVehicleUpdate } from '@yadli/domain';
import { VehicleService } from '../../../shared/services/vehicle.service';
import { SharedService } from '../../../shared/services/shared.service';

@Component({
  selector: 'app-form-vehicle',
  templateUrl: './form-vehicle.component.html',
  styleUrls: ['./form-vehicle.component.scss'],
})
export class FormVehicleComponent implements OnInit {
  isEditMode = false;
  isLoadingSave = false;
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
    this.sharedService.toolbarTitle.set(
      this.translocoService.translate(
        this.isEditMode ? 'vehicleForm.navbarTitleUpdate' : 'vehicleForm.navbarTitleCreate'
      )
    );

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

    this.fuelType.push({ key: 'Petrol', value: this.translocoService.translate('app.fuelType-petrol') });
    this.fuelType.push({ key: 'Electric', value: this.translocoService.translate('app.fuelType-electric') });
    this.fuelType.push({ key: 'Diesel', value: this.translocoService.translate('app.fuelType-diesel') });
    this.fuelType.push({ key: 'Gaseous', value: this.translocoService.translate('app.fuelType-gaseous') });
    this.fuelType.push({ key: 'Hybrid', value: this.translocoService.translate('app.fuelType-hybrid') });
    this.fuelType.push({ key: 'Other', value: this.translocoService.translate('app.fuelType-other') });
  }

  initEdit() {
    if (this.isEditMode) {
      this.vehicleService.view({ id: this.vehicleId }).subscribe({
        next: result => {
          this.form.setValue({
            name: result?.name,
            brandName: result?.brandName,
            modelName: result?.modelName,
            year: result?.year,
            fuelType: result?.fuelType,
            tankCapacity: result?.tankCapacity,
            licenseNo: result?.licenseNo,
            vin: result?.vin,
            note: result?.note,
          });
        },
      });
    }
  }

  saveClick() {
    if (!this.form.valid) {
      this.toastService.warning(this.translocoService.translate('app.fillAllItem'));
      return;
    }

    this.isLoadingSave = true;

    if (this.isEditMode) {
      const payload: IVehicleUpdate = { ...this.form.value, id: this.vehicleId };
      this.vehicleService
        .update(payload)
        .subscribe(result => {
          if (result) {
            if (result.success) {
              this.toastService.success(this.translocoService.translate('app.toastUpdate'));
              this.router.navigate(['/home/vehicles']);
            } else {
              this.toastService.success(this.translocoService.translate('app.toastError'));
            }
          }
        })
        .add(() => {
          this.isLoadingSave = false;
        });
    } else {
      this.vehicleService
        .create(this.form.value)
        .subscribe(result => {
          if (result) {
            if (result.success) {
              this.toastService.success(this.translocoService.translate('app.toastDone'));
              this.router.navigate(['/vehicle/list']);
            } else {
              this.toastService.success(this.translocoService.translate('app.toastError'));
            }
          }
        })
        .add(() => {
          this.isLoadingSave = false;
        });
    }
  }

  deleteClick() {
    this.isLoadingSave = true;
    this.vehicleService
      .delete({ id: this.vehicleId })
      .subscribe({
        next: () => {
          this.toastService.success(this.translocoService.translate('app.toastDone'));
          this.router.navigate(['/vehicle/list']);
        },
      })
      .add(() => {
        this.isLoadingSave = false;
      });
  }
}
