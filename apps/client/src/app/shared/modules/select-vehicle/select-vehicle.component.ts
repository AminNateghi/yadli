import { Component, Output, EventEmitter, Input } from '@angular/core';
import { IResponseUserVehicles } from '@yadli/domain';
import { VehicleService } from '../../services/vehicle.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-ui-select-vehicle',
  templateUrl: './select-vehicle.component.html',
  styleUrls: ['./select-vehicle.component.scss'],
})
export class UiSelectVehicleComponent {
  @Input() showEdit = false;
  @Output() valueChange = new EventEmitter<IResponseUserVehicles>();

  selectedVehicleId = '';
  selectedVehicleName = '';
  isLoading = false;
  vehicles: IResponseUserVehicles[] = [];

  constructor(private router: Router, private vehicleService: VehicleService) {
    this.getData();
  }

  getData() {
    this.isLoading = true;
    this.vehicleService
      .list()
      .subscribe(result => {
        if (result.success && result.data) {
          this.vehicles = result.data ?? [];
          if (result.data?.length >= 1) {
            const localVehicle = localStorage.getItem('vehicle');
            if (localVehicle) {
              const item = result.data.find(i => i.id == localVehicle);
              if (item) {
                this.selectedVehicleId = item.id;
                this.selectedVehicleName = item.name;
                this.valueChange.emit(item);
              }
            } else {
              const item = result?.data[0];
              this.selectedVehicleId = item.id;
              this.selectedVehicleName = item.name;
              this.valueChange.emit(item);
            }
          }
        }
      })
      .add(() => {
        this.isLoading = false;
      });
  }

  handleAdd() {
    this.router.navigate(['/vehicle/form']);
  }

  handleChange(event: Event) {
    const element = event.target as HTMLInputElement;
    const item = this.vehicles.find(i => i.id == element.value);
    if (item) {
      this.selectedVehicleId = item?.id;
      this.selectedVehicleName = item?.name;
    }
  }

  handleOk() {
    const item = this.vehicles.find(i => i.id == this.selectedVehicleId);
    if (item) {
      localStorage.setItem('vehicle', item?.id);
      this.valueChange.emit(item);
    }
  }

  handleEdit() {
    this.router.navigate(['/vehicle/form'], { queryParams: { id: this.selectedVehicleId } });
  }
}
