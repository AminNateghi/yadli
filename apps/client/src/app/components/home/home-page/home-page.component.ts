import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SharedService } from '../../../shared/services/shared.service';
import { VehicleService } from '../../../shared/services/vehicle.service';
import { IResponseUserVehicles } from '@yadli/domain';

@Component({
  selector: 'app-home-page',
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.scss'],
})
export class HomeComponent implements OnInit {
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
      .getAll()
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
