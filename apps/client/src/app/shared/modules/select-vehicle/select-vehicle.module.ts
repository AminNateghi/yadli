import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiSelectVehicleComponent } from './select-vehicle.component';
import { TranslocoModule } from '@jsverse/transloco';

@NgModule({
  declarations: [UiSelectVehicleComponent],
  imports: [CommonModule, TranslocoModule],
  exports: [UiSelectVehicleComponent],
})
export class UiSelectVehicleModule {}
