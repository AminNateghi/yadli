import { AfterViewInit, Component, OnInit } from '@angular/core';
import { FormControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { TranslocoService } from '@jsverse/transloco';
import { Jalali } from 'jalali-ts';
import { FuelService } from '../../../shared/services/fuel.service';
import { HistoryService } from '../../../shared/services/history.service';
import { SharedService } from '../../../shared/services/shared.service';

interface FormValues {
  odometer: number;
  liters: number;
  price: number;
  totalCost: number;
  fullTank: boolean;
  place: string;
  note: string;
  dateTime: Date;
}

@Component({
  selector: 'app-add-fuel-vehicle',
  templateUrl: './fuel-vehicle.component.html',
  styleUrls: ['./fuel-vehicle.component.scss'],
})
export class FuelVehicleComponent implements OnInit, AfterViewInit {
  isLoading = false;
  isLoadingSave = false;
  isEditMode = false;
  fuelId = '';
  vehicleId = '';
  form: FormGroup = new FormGroup({});
  maxDate = Jalali.now().valueOf();
  lastOdometer = 0;
  selectedDate = '';

  constructor(
    private formBuilder: FormBuilder,
    private sharedService: SharedService,
    private toastService: ToastrService,
    private router: Router,
    private activeRoute: ActivatedRoute,
    private fuelService: FuelService,
    private historyService: HistoryService,
    private translocoService: TranslocoService
  ) {
    this.isLoading = true;
  }

  ngAfterViewInit(): void {
    this.initEdit();
    this.isLoading = false;
  }

  ngOnInit(): void {
    this.fuelId = this.activeRoute.snapshot.queryParams['id'];
    this.vehicleId = this.activeRoute.snapshot.queryParams['vehicleId'];
    this.isEditMode = Boolean(this.fuelId);

    if (!this.vehicleId) {
      this.toastService.warning(this.translocoService.translate('app.selectDefaultVehicleMessage'));
      this.router.navigate(['home']);
    }

    this.sharedService.toolbarTitle.set(
      this.translocoService.translate(
        this.isEditMode ? 'vehicleFuel.navbarTitleUpdate' : 'vehicleFuel.navbarTitleCreate'
      )
    );

    this.initFields();
  }

  initFields() {
    const today = Jalali.timestamp(new Date().getTime()).format('YYYY/MM/DD');
    this.form = this.formBuilder.group({
      odometer: new FormControl('', Validators.required),
      liters: new FormControl(),
      price: new FormControl(),
      totalCost: new FormControl(),
      fullTank: new FormControl(false),
      place: new FormControl(),
      note: new FormControl(),
      dateTime: new FormControl(today),
    });

    let isUpdatingTotalCost = false;
    this.form.valueChanges.subscribe((values: FormValues) => {
      if (values.liters && values.price) {
        // Prevent recursive update
        if (!isUpdatingTotalCost) {
          isUpdatingTotalCost = true; // Set the flag to true
          this.form.get('totalCost')?.patchValue(values.liters * values.price, { emitEvent: false });
          isUpdatingTotalCost = false; // Reset the flag
        }
      }
    });

    this.historyService.lastOdometer().subscribe({
      next: result => {
        this.lastOdometer = result;
      },
    });

    this.selectedDate = new Date().toISOString();
  }

  initEdit() {
    if (this.isEditMode) {
      this.fuelService.view({ id: this.fuelId }).subscribe({
        next: result => {
          if (result) {
            this.form.setValue({
              odometer: result.odometer,
              liters: result.fuel.liters,
              price: result.fuel.price,
              totalCost: result.price,
              fullTank: result.fuel.fullTank,
              place: result.place,
              note: result.note,
              dateTime: Jalali.timestamp(new Date(result.dateTime).getTime()).format('YYYY/MM/DD'),
            });

            this.selectedDate = result.dateTime;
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

    // if (this.form.value.odometer < this.lastOdometer) {
    //   this.toastService.error(this.translocoService.translate('vehicleFuel.messageOdometer'));
    //   return;
    // }

    this.isLoadingSave = true;
    const payload: FormValues = { ...this.form.value };
    // delete payload.dateTime;

    if (this.isEditMode) {
      this.fuelService
        .update({
          id: this.fuelId,
          fuel: { price: payload.price, fullTank: payload.fullTank, liters: payload.liters },
          vehicleId: this.vehicleId,
          dateTime: this.selectedDate ? new Date(this.selectedDate).toISOString() : new Date().toISOString(),
          odometer: payload.odometer,
          price: payload.totalCost,
          note: payload.note,
          place: payload.place,
        })
        .subscribe({
          next: result => {
            if (result.ok) {
              this.toastService.success(this.translocoService.translate('app.toastDone'));
              this.router.navigate(['/home/timeline']);
            } else {
              this.toastService.error(this.translocoService.translate('app.toastError'));
            }
          },
          error: () => {
            this.toastService.error(this.translocoService.translate('app.toastError'));
          },
        })
        .add(() => {
          this.isLoadingSave = false;
        });
    } else {
      this.fuelService
        .create({
          fuel: { price: payload.price, fullTank: payload.fullTank, liters: payload.liters },
          vehicleId: this.vehicleId,
          dateTime: new Date(this.selectedDate).toISOString(),
          odometer: payload.odometer,
          price: payload.totalCost,
          note: payload.note,
          place: payload.place,
        })
        .subscribe({
          next: result => {
            if (result.ok) {
              this.toastService.success(this.translocoService.translate('app.toastDone'));
              this.router.navigate(['/home/vehicles']);
            } else {
              this.toastService.error(this.translocoService.translate('app.toastError'));
            }
          },
          error: () => {
            this.toastService.error(this.translocoService.translate('app.toastError'));
          },
        })
        .add(() => {
          this.isLoadingSave = false;
        });
    }
  }

  deleteClick() {
    this.isLoadingSave = true;
    this.fuelService
      .delete({ id: this.fuelId })
      .subscribe({
        next: () => {
          this.toastService.success(this.translocoService.translate('app.toastDone'));
          this.router.navigate(['/home/timeline']);
        },
      })
      .add(() => {
        this.isLoadingSave = false;
      });
  }

  handleSelectedDate(value: string) {
    this.selectedDate = value;
  }
}
