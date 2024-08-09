import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { IResponseUserVehicles } from '@yadli/domain';
import { SharedService } from '../../../shared/services/shared.service';
import { VehicleService } from '../../../shared/services/vehicle.service';

@Component({
  selector: 'app-dashboard-page',
  templateUrl: './dashboard-page.component.html',
  styleUrls: ['./dashboard-page.component.scss'],
})
export class DashboardPageComponent implements OnInit {
  isLoading = false;
  vehicles: IResponseUserVehicles[] = [];

  constructor(
    private router: Router,
    private sharedService: SharedService,
    private vehicleService: VehicleService
  ) {}

  ngOnInit(): void {
    this.sharedService.toolbarState.next({ title: 'YADLI' });
    this.getData();
  }

  getData() {
    this.isLoading = true;
    this.vehicleService
      .list()
      .subscribe(result => {
        if (result.success) {
          this.vehicles = result.data ?? [];
        }
      })
      .add(() => {
        this.isLoading = false;
      });
  }

  addVehicleClick() {
    this.router.navigate(['vehicle', 'add']);
  }
}
