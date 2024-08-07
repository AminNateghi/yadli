import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SharedService } from '../../../shared/services/shared.service';
import { VehicleService } from '../../../shared/services/vehicle.service';
import { TranslocoService } from '@jsverse/transloco';
import { IResponseUserVehicles } from '@yadli/domain';

@Component({
  selector: 'app-list-vehicle',
  templateUrl: './list-vehicle.component.html',
  styleUrls: ['./list-vehicle.component.scss'],
})
export class ListVehicleComponent implements OnInit {
  vehicles: IResponseUserVehicles[] = [];

  constructor(
    private sharedService: SharedService,
    private router: Router,
    private vehicleService: VehicleService,
    private translocoService: TranslocoService
  ) {}

  ngOnInit(): void {
    this.sharedService.toolbarState.next({
      title: this.translocoService.translate('vehicleList.navbarTitle'),
    });

    this.initData();
  }

  initData() {
    this.vehicleService.list().subscribe({
      next: response => {
        if (response.success && response.data) {
          this.vehicles = response?.data;
        }
      },
    });
  }

  handleAdd() {
    this.router.navigate(['/vehicle/form']);
  }

  handleEdit(id: string) {
    this.router.navigate(['/vehicle/form'], { queryParams: { id } });
  }
}
