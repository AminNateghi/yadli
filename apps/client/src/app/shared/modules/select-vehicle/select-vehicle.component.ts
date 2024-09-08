import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IResponseUserVehicles } from '@yadli/domain';
import { VehicleService } from '../../services/vehicle.service';
import { UserService } from '../../services/user.service';
import { SharedService } from '../../services/shared.service';

const keyVehicle = 'vehicle';

@Component({
  selector: 'app-ui-select-vehicle',
  templateUrl: './select-vehicle.component.html',
  styleUrls: ['./select-vehicle.component.scss'],
})
export class UiSelectVehicleComponent {
  tmpSelectedVehicleId = '';
  selectedVehicleId = '';
  selectedVehicleName = '';
  vehicles: IResponseUserVehicles[] = [];

  constructor(
    private router: Router,
    private vehicleService: VehicleService,
    private userService: UserService,
    private shareService: SharedService
  ) {
    this.getUserDefaults();
    this.getUserVehicles();
  }

  getUserDefaults() {
    this.userService.view().subscribe({
      next: result => {
        const vehicle = result.defaultVehicle;
        if (vehicle) {
          localStorage.setItem(keyVehicle, JSON.stringify(vehicle));
          this.tmpSelectedVehicleId = vehicle.id;
          this.selectedVehicleId = vehicle.id;
          this.selectedVehicleName = vehicle.name;
          this.changeVehicle(vehicle.id);
          this.shareService.selectedVehicle.set(vehicle);
        }
      },
    });
  }

  getUserVehicles() {
    this.vehicleService.list().subscribe(result => {
      this.shareService.userVehicles.set(result ?? []);
      this.vehicles = result ?? [];
    });
  }

  changeVehicle(vehicleId: string) {
    this.userService.updateDefaults({ vehicle: vehicleId }).subscribe();
  }

  handleAdd() {
    this.router.navigate(['/vehicle/form']);
  }

  handleChange(event: Event) {
    const element = event.target as HTMLInputElement;
    // const item = this.vehicles.find(i => i.id == element.value);
    this.tmpSelectedVehicleId = element.value;
    // if (item) {
    // this.selectedVehicleName = item?.name;
    // }
  }

  handleSave() {
    const item = this.vehicles.find(i => i.id == this.tmpSelectedVehicleId);

    if (item) {
      this.userService.updateDefaults({ vehicle: this.tmpSelectedVehicleId }).subscribe();
      this.shareService.selectedVehicle.set(item);
      this.selectedVehicleId = item.id;
      this.selectedVehicleName = item.name;
    }
  }
}
