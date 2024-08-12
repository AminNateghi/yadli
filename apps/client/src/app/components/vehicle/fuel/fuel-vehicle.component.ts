import { Component, OnInit } from '@angular/core';
import { FormControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Jalali } from 'jalali-ts';
import { KeyValue } from '@angular/common';
import { TranslocoService } from '@jsverse/transloco';
import { IVehicleFuel } from '@yadli/domain';
import { SharedService } from '../../../shared/services/shared.service';
import { FuelService } from '../../../shared/services/fuel.service';
import { IActiveDate } from '../../../shared/modules/persian-datepicker/interface';

@Component({
  selector: 'app-add-fuel-vehicle',
  templateUrl: './fuel-vehicle.component.html',
  styleUrls: ['./fuel-vehicle.component.scss'],
})
export class FuelVehicleComponent implements OnInit {
  isEditMode = false;
  fuelId = '';
  vehicleId = '';
  form: FormGroup = new FormGroup({});
  fuelType: KeyValue<string, string>[] = [];

  controlDate = new FormControl();
  maxDate = Jalali.now().valueOf();
  selectedDate = new Date().toISOString();

  constructor(
    private formBuilder: FormBuilder,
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
      fullTank: new FormControl(false),
      dateTime: new FormControl(new Date()),
      note: new FormControl(),
    });
  }

  selectDate(value: IActiveDate) {
    this.selectedDate = new Date(value.gregorian).toISOString();
  }

  saveClick() {
    if (!this.form.valid || !this.selectedDate) {
      this.toastService.warning(this.translocoService.translate('app.fillAllItem'));
      return;
    }

    const payload = { ...this.form.value };
    delete payload['dateTime'];

    this.fuelService
      .create({ fuel: payload, vehicleId: this.vehicleId, dateTime: new Date(this.selectedDate) })
      .subscribe(result => {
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
