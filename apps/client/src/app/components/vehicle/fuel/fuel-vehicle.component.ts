import { AfterContentInit, AfterViewInit, Component, OnInit } from '@angular/core';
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
import { OnModuleInit } from '@nestjs/common';

@Component({
  selector: 'app-add-fuel-vehicle',
  templateUrl: './fuel-vehicle.component.html',
  styleUrls: ['./fuel-vehicle.component.scss'],
})
export class FuelVehicleComponent implements OnInit, AfterViewInit {
  isEditMode = false;
  fuelId = '';
  vehicleId = '';
  form: FormGroup = new FormGroup({});
  fuelType: KeyValue<string, string>[] = [];

  // controlDate = new FormControl();
  maxDate = Jalali.now().valueOf();
  // selectedDate = new Date().toISOString();

  constructor(
    private formBuilder: FormBuilder,
    private sharedService: SharedService,
    private toastService: ToastrService,
    private router: Router,
    private activeRoute: ActivatedRoute,
    private fuelService: FuelService,
    private translocoService: TranslocoService
  ) {}

  ngAfterViewInit(): void {
    this.initEdit();
  }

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
      place: new FormControl(),
      note: new FormControl(),
      dateTime: new FormControl(Jalali.timestamp(new Date().getTime()).format('YYYY/MM/DD')),
    });
  }

  initEdit() {
    if (this.isEditMode) {
      this.fuelService.view({ id: this.fuelId }).subscribe({
        next: result => {
          if (result) {
            this.form.setValue({
              odometer: result.fuel.odometer,
              liters: result.fuel.liters,
              price: result.fuel.price,
              totalCost: result.fuel.totalCost,
              fullTank: result.fuel.fullTank,
              place: result.fuel.place,
              note: result.fuel.note,
              dateTime: Jalali.timestamp(new Date(result.dateTime).getTime()).format('YYYY/MM/DD'),
            });
          }
        },
      });
    }
  }

  // handleSelectDate(value: IActiveDate) {
  //   console.log(new Date(value.gregorian).toISOString());

  //   // this.form.patchValue({ dateTime: new Date(value.gregorian).toISOString() });
  // }

  saveClick() {
    if (!this.form.valid) {
      this.toastService.warning(this.translocoService.translate('app.fillAllItem'));
      return;
    }

    const payload = { ...this.form.value };

    const d = new Date(Jalali.parse(payload.dateTime).gregorian('YYYY-MM-DD HH:mm:ss.SSS'));
    delete payload.dateTime;

    if (this.isEditMode) {
      this.fuelService.update({ id: this.fuelId, fuel: payload, vehicleId: this.vehicleId, dateTime: d }).subscribe({
        next: result => {
          if (result.ok) {
            this.toastService.success(this.translocoService.translate('app.toastDone'));
            this.router.navigate(['/home/vehicles']);
          } else {
            this.toastService.success(this.translocoService.translate('app.toastError'));
          }
        },
        error: () => {
          this.toastService.success(this.translocoService.translate('app.toastError'));
        },
      });
    } else {
      this.fuelService.create({ fuel: payload, vehicleId: this.vehicleId, dateTime: d }).subscribe(result => {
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
