import { Component, effect, OnInit } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { IResponseUserVehicles, IStats } from '@yadli/domain';
import { DashboardService } from '../../../shared/services/dashboard.service';
import { SharedService } from '../../../shared/services/shared.service';

@Component({
  selector: 'app-dashboard-page',
  templateUrl: './dashboard-page.component.html',
  styleUrls: ['./dashboard-page.component.scss'],
})
export class DashboardPageComponent implements OnInit {
  isLoading = false;
  stats: IStats | undefined;
  userVehicles: IResponseUserVehicles[] = [];
  currentVehicleId = '';

  constructor(
    private sharedService: SharedService,
    private translocoService: TranslocoService,
    private dashboardService: DashboardService
  ) {
    effect(() => {
      this.currentVehicleId = this.sharedService.selectedVehicle()?.id;
      this.userVehicles = this.sharedService.userVehicles();
      this.getData();
    });
  }

  ngOnInit(): void {
    this.sharedService.toolbarTitle.set(this.translocoService.translate('app.name'));
  }

  getData() {
    this.isLoading = true;

    if (this.currentVehicleId)
      this.dashboardService
        .stats({ vehicleId: this.currentVehicleId })
        .subscribe({
          next: result => {
            this.stats = result;
          },
        })
        .add(() => {
          this.isLoading = false;
        });
    else {
      this.isLoading = false;
    }
  }
}
