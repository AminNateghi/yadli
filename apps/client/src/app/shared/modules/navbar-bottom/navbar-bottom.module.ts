import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslocoModule } from '@jsverse/transloco';
import { UiNavbarBottomComponent } from './navbar-bottom.component';
import { IconHomeComponent } from '../../icons/icon-home.component';
import { IconVehicleComponent } from '../../icons/icon-vehicle.component';
import { IconReportComponent } from '../../icons/icon-report.component';
import { RouterModule } from '@angular/router';

@NgModule({
  declarations: [UiNavbarBottomComponent],
  imports: [CommonModule, TranslocoModule, RouterModule, IconHomeComponent, IconVehicleComponent, IconReportComponent],
  exports: [UiNavbarBottomComponent],
})
export class UiNavbarBottomModule {}
