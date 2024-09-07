import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiSelectVehicleComponent } from './select-vehicle.component';
import { TranslocoModule } from '@jsverse/transloco';
import { IconEditComponent } from '../../icons/icon-edit.component';
import { VehicleService } from '../../services/vehicle.service';
import { UserService } from '../../services/user.service';
import { IconVehicleComponent } from "../../icons/icon-vehicle.component";

@NgModule({
  declarations: [UiSelectVehicleComponent],
  imports: [CommonModule, TranslocoModule, IconEditComponent, IconVehicleComponent],
  exports: [UiSelectVehicleComponent],
  providers: [VehicleService, UserService],
})
export class UiSelectVehicleModule {}
