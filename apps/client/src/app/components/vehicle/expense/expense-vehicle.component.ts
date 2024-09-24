import { AfterViewInit, Component, OnInit } from '@angular/core';
import { FormControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { KeyValue } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { TranslocoService } from '@jsverse/transloco';
import { Jalali } from 'jalali-ts';
import { SharedService } from '../../../shared/services/shared.service';
import { ExpenseService } from '../../../shared/services/expense.service';
import { ExpenseTypeEnum } from '@yadli/domain';
import { HistoryService } from '../../../shared/services/history.service';

interface Form {
  odometer: number;
  price: number;
  place: string;
  note: string;
  dateTime: Date;
  expenseType: ExpenseTypeEnum;
}

@Component({
  selector: 'app-add-expense-vehicle',
  templateUrl: './expense-vehicle.component.html',
  styleUrls: ['./expense-vehicle.component.scss'],
})
export class ExpenseVehicleComponent implements OnInit, AfterViewInit {
  isLoading = false;
  isLoadingSave = false;
  isEditMode = false;
  expenseId = '';
  vehicleId = '';
  form: FormGroup = new FormGroup({});
  expenseType: KeyValue<string, string>[] = [];
  maxDate = Jalali.now().valueOf();
  lastOdometer = 0;
  selectedDate = '';

  constructor(
    private formBuilder: FormBuilder,
    private sharedService: SharedService,
    private toastService: ToastrService,
    private router: Router,
    private activeRoute: ActivatedRoute,
    private expenseService: ExpenseService,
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
    this.expenseId = this.activeRoute.snapshot.queryParams['id'];
    this.vehicleId = this.activeRoute.snapshot.queryParams['vehicleId'];
    this.isEditMode = Boolean(this.expenseId);

    this.sharedService.toolbarTitle.set(
      this.translocoService.translate(
        this.isEditMode ? 'vehicleExpense.navbarTitleUpdate' : 'vehicleExpense.navbarTitleCreate'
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
      expenseType: new FormControl(),
      dateTime: new FormControl(Jalali.timestamp(new Date().getTime()).format('YYYY/MM/DD')),
    });

    this.historyService.lastOdometer().subscribe({
      next: result => {
        this.lastOdometer = result;
      },
    });

    this.expenseType.push({ key: 'Fine', value: this.translocoService.translate('app.expenseType-fine') });
    this.expenseType.push({ key: 'Insurances', value: this.translocoService.translate('app.expenseType-insurances') });
    this.expenseType.push({ key: 'Parking', value: this.translocoService.translate('app.expenseType-parking') });
    this.expenseType.push({ key: 'Tax', value: this.translocoService.translate('app.expenseType-tax') });
    this.expenseType.push({ key: 'Tolls', value: this.translocoService.translate('app.expenseType-tolls') });
    this.expenseType.push({
      key: 'Registration',
      value: this.translocoService.translate('app.expenseType-registration'),
    });
    this.expenseType.push({
      key: 'Reimbursement',
      value: this.translocoService.translate('app.expenseType-reimbursement'),
    });
    this.expenseType.push({ key: 'Other', value: this.translocoService.translate('app.expenseType-other') });
  }

  initEdit() {
    if (this.isEditMode) {
      this.expenseService.view({ id: this.expenseId }).subscribe({
        next: result => {
          if (result) {
            this.form.setValue({
              odometer: result.odometer,
              price: result.price,
              place: result.place,
              note: result.note,
              dateTime: Jalali.timestamp(new Date(result.dateTime).getTime()).format('YYYY/MM/DD'),
              expenseType: result.expense.type,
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
      this.expenseService
        .update({
          id: this.expenseId,
          expense: {
            type: payload.expenseType,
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
      this.expenseService
        .create({
          expense: {
            type: payload.expenseType,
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
    this.expenseService
      .delete({ id: this.expenseId })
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
