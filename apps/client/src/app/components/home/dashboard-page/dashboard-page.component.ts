import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';
import { IResponseUserVehicles, IStats } from '@yadli/domain';
import { SharedService } from '../../../shared/services/shared.service';
import { VehicleService } from '../../../shared/services/vehicle.service';
import { DashboardService } from '../../../shared/services/dashboard.service';
import { UserService } from '../../../shared/services/user.service';

@Component({
  selector: 'app-dashboard-page',
  templateUrl: './dashboard-page.component.html',
  styleUrls: ['./dashboard-page.component.scss'],
})
export class DashboardPageComponent implements OnInit {
  isLoading = false;
  stats: IStats | undefined;
  vehicles: IResponseUserVehicles[] = [];
  currentVehicleId: string | null = '';

  constructor(
    private router: Router,
    private sharedService: SharedService,
    private translocoService: TranslocoService,
    private dashboardService: DashboardService,
    private vehicleService: VehicleService,
    private userService: UserService
  ) {
    this.currentVehicleId = localStorage.getItem('vehicle');
  }

  ngOnInit(): void {
    this.sharedService.toolbarTitle.set(this.translocoService.translate('app.name'));
    this.getData();
  }

  getData() {
    this.isLoading = true;

    this.userService.view().subscribe({
      next: result => {
        console.log(1);

        this.currentVehicleId = result.defaultVehicle;
      },
    });

    this.vehicleService.list().subscribe({
      next: result => {
        console.log(2);
        if (result.success && result.data) {
          this.vehicles = result.data;

          // load stats after fetched user-vehicles
          this.dashboardService.stats({ vehicleId: this.currentVehicleId! }).subscribe({
            next: result => {
              this.stats = result;
            },
            complete: () => {
              this.isLoading = false;
            },
            error: () => {
              this.isLoading = false;
            },
          });
        }
      },
    });
  }

  addVehicleClick() {
    this.router.navigate(['vehicle', 'add']);
  }
}
