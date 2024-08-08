import { Component, Output, EventEmitter, Input } from '@angular/core';
import { IResponseUserVehicles } from '@yadli/domain';
import { VehicleService } from '../../services/vehicle.service';
import { Router } from '@angular/router';

interface Themes {
  id: string;
  isDark: boolean;
}

@Component({
  selector: 'app-ui-select-vehicle',
  templateUrl: './select-vehicle.component.html',
  styleUrls: ['./select-vehicle.component.scss'],
})
export class UiSelectVehicleComponent {
  @Input() showEdit = false;
  @Output() valueChange = new EventEmitter<IResponseUserVehicles>();

  selectedVehicle: IResponseUserVehicles | undefined;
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

          if (result.data?.length === 1) {
            const id = result?.data[0];
            this.selectedVehicle = id;
            this.valueChange.emit(id);
          }
        }
      })
      .add(() => {
        this.isLoading = false;
      });
  }

  handleChange(event: any) {
    this.selectedVehicle = event.target.value;
  }

  handleSelect() {
    this.valueChange.emit(this.selectedVehicle);
  }

  handleEdit() {
    this.router.navigate(['/vehicle/form'], { queryParams: { id: this.selectedVehicle?.id } });
  }
}
