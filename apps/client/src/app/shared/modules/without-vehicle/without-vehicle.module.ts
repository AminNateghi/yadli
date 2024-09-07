import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WithoutVehicleComponent } from './without-vehicle.component';
import { TranslocoModule } from '@jsverse/transloco';

@NgModule({
  declarations: [WithoutVehicleComponent],
  imports: [CommonModule, TranslocoModule],
  exports: [WithoutVehicleComponent],
})
export class WithoutVehicleModule {}
