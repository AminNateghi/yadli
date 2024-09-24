import { AfterViewInit, Component, OnInit } from '@angular/core';
import { FormControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { KeyValue } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { TranslocoService } from '@jsverse/transloco';
import { Jalali } from 'jalali-ts';
import { ServiceTypeEnum } from '@yadli/domain';
import { SharedService } from '../../../shared/services/shared.service';
import { ServiceService } from '../../../shared/services/service.service';
import { HistoryService } from '../../../shared/services/history.service';

interface Form {
  odometer: number;
  price: number;
  place: string;
  note: string;
  dateTime: Date;
  serviceType: ServiceTypeEnum;
}

@Component({
  selector: 'app-add-service-vehicle',
  templateUrl: './service-vehicle.component.html',
  styleUrls: ['./service-vehicle.component.scss'],
})
export class ServiceVehicleComponent implements OnInit, AfterViewInit {
  isLoading = false;
  isLoadingSave = false;
  isEditMode = false;
  serviceId = '';
  vehicleId = '';
  form: FormGroup = new FormGroup({});
  serviceType: KeyValue<string, string>[] = [];
  maxDate = Jalali.now().valueOf();
  lastOdometer = 0;
  selectedDate = '';

  constructor(
    private formBuilder: FormBuilder,
    private sharedService: SharedService,
    private toastService: ToastrService,
    private router: Router,
    private activeRoute: ActivatedRoute,
    private serviceService: ServiceService,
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
    this.serviceId = this.activeRoute.snapshot.queryParams['id'];
    this.vehicleId = this.activeRoute.snapshot.queryParams['vehicleId'];
    this.isEditMode = Boolean(this.serviceId);

    this.sharedService.toolbarTitle.set(
      this.translocoService.translate(
        this.isEditMode ? 'vehicleService.navbarTitleUpdate' : 'vehicleService.navbarTitleCreate'
      )
    );

    this.initFields();
  }

  initFields() {
    this.form = this.formBuilder.group({
      odometer: new FormControl('', Validators.required),
      price: new FormControl(),
      place: new FormControl(),
      note: new FormControl(),
      serviceType: new FormControl(),
      dateTime: new FormControl(Jalali.timestamp(new Date().getTime()).format('YYYY/MM/DD')),
    });

    this.historyService.lastOdometer().subscribe({
      next: result => {
        this.lastOdometer = result;
      },
    });

    this.serviceType.push({ key: 'Tuning', value: this.translocoService.translate('app.serviceType-tuning') });
    this.serviceType.push({ key: 'AirConditioning', value: this.translocoService.translate('app.serviceType-airconditioning') });
    this.serviceType.push({ key: 'Battery', value: this.translocoService.translate('app.serviceType-battery') });
    this.serviceType.push({ key: 'BreakSystem', value: this.translocoService.translate('app.serviceType-breaksystem') });
    this.serviceType.push({ key: 'CarWash', value: this.translocoService.translate('app.serviceType-carwash') });
    this.serviceType.push({ key: 'Lubricants', value: this.translocoService.translate('app.serviceType-lubricants') });
    this.serviceType.push({ key: 'Tires', value: this.translocoService.translate('app.serviceType-tires') });
    this.serviceType.push({ key: 'Coolant', value: this.translocoService.translate('app.serviceType-coolant') });
    this.serviceType.push({ key: 'SuspensionSystem', value: this.translocoService.translate('app.serviceType-suspensionsystem') });
    this.serviceType.push({ key: 'Engine', value: this.translocoService.translate('app.serviceType-engine') });
    this.serviceType.push({ key: 'Repair', value: this.translocoService.translate('app.serviceType-repair') });
    this.serviceType.push({ key: 'Other', value: this.translocoService.translate('app.serviceType-other') });
  }

  initEdit() {
    if (this.isEditMode) {
      this.serviceService.view({ id: this.serviceId }).subscribe({
        next: result => {
          if (result) {
            this.form.setValue({
              odometer: result.odometer,
              price: result.price,
              place: result.place,
              note: result.note,
              dateTime: Jalali.timestamp(new Date(result.dateTime).getTime()).format('YYYY/MM/DD'),
              serviceType: result.service.type,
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
    const payload: Form = { ...this.form.value };

    if (this.isEditMode) {
      this.serviceService
        .update({
          id: this.serviceId,
          service: {
            type: payload.serviceType,
          },
          vehicleId: this.vehicleId,
          dateTime: new Date(this.selectedDate),
          odometer: payload.odometer,
          price: payload.price,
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
      this.serviceService
        .create({
          service: {
            type: payload.serviceType,
          },
          vehicleId: this.vehicleId,
          dateTime: new Date(this.selectedDate),
          odometer: payload.odometer,
          price: payload.price,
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
    this.serviceService
      .delete({ id: this.serviceId })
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
