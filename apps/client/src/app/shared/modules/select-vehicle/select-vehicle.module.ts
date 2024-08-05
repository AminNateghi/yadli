import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiSelectVehicleComponent } from './select-vehicle.component';
import { TranslocoModule } from '@jsverse/transloco';
import { IconEditComponent } from '../../icons/icon-edit.component';

@NgModule({
  declarations: [UiSelectVehicleComponent],
  imports: [CommonModule, TranslocoModule, IconEditComponent],
  exports: [UiSelectVehicleComponent],
})
export class UiSelectVehicleModule {}
