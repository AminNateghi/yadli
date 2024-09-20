import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslocoModule } from '@jsverse/transloco';
import { TimelinePageComponent } from './timeline-page.component';
import { IconFuelComponent } from '../../../shared/icons/icon-fuel.component';
import { HistoryService } from '../../../shared/services/history.service';
import { UserService } from '../../../shared/services/user.service';
import { IconUserComponent } from '../../../shared/icons/icon-user.component';
import { IconTomanComponent } from '../../../shared/icons/icon-toman.component';
import { IconRialComponent } from '../../../shared/icons/icon-rial.component';
import { PersianCalendarModule } from '../../../shared/modules/persian-calendar/persian-calendar.module';
import { IconInfoComponent } from '../../../shared/icons/icon-info.component';
import { IconCloseComponent } from '../../../shared/icons/icon-close.component';
import { SharedPipeModule } from '../../../shared/shared-pipe.module';
import { WithoutVehicleModule } from '../../../shared/modules/without-vehicle/without-vehicle.module';
import { IconCostComponent } from '../../../shared/icons/icon-cost.component';
import { IconTollComponent } from "../../../shared/icons/icon-toll.component";
import { IconBoxComponent } from "../../../shared/icons/icon-box.component";
import { IconFineComponent } from "../../../shared/icons/icon-fine.component";
import { IconReimbursementComponent } from "../../../shared/icons/icon-reimbursement.component";
import { IconUmbrellaComponent } from "../../../shared/icons/icon-umbrella.component";
import { IconParkingComponent } from "../../../shared/icons/icon-parking.component";
import { IconPercentComponent } from "../../../shared/icons/icon-percent.component";
import { IconIdentityComponent } from "../../../shared/icons/icon-identity.component";
import { IconToolsComponent } from "../../../shared/icons/icon-tools.component";
import { IconSnowComponent } from "../../../shared/icons/icon-snow.component";
import { IconEngineComponent } from "../../../shared/icons/icon-engine.component";
import { IconBatteryComponent } from "../../../shared/icons/icon-battery.component";
import { IconBreakSystemComponent } from "../../../shared/icons/icon-break-system.component";
import { IconSuspensionSystemComponent } from "../../../shared/icons/icon-suspension-system.component";
import { IconOilComponent } from "../../../shared/icons/icon-oil.component";
import { IconTemperatureComponent } from "../../../shared/icons/icon-temperature.component";
import { IconTireComponent } from "../../../shared/icons/icon-tire.component";
import { IconTuningComponent } from "../../../shared/icons/icon-tuning.component";
import { IconCarWashComponent } from "../../../shared/icons/icon-car-wash.component";
import { LoadingModule } from "../../../shared/modules/loading/loading.module";

const routes: Routes = [
  {
    path: '',
    component: TimelinePageComponent,
  },
];

@NgModule({
  declarations: [TimelinePageComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    FormsModule,
    ReactiveFormsModule,
    TranslocoModule,
    IconFuelComponent,
    IconUserComponent,
    IconTomanComponent,
    IconRialComponent,
    PersianCalendarModule,
    SharedPipeModule,
    IconInfoComponent,
    IconCloseComponent,
    WithoutVehicleModule,
    IconCostComponent,
    IconTollComponent,
    IconBoxComponent,
    IconFineComponent,
    IconReimbursementComponent,
    IconUmbrellaComponent,
    IconParkingComponent,
    IconPercentComponent,
    IconIdentityComponent,
    IconToolsComponent,
    IconSnowComponent,
    IconEngineComponent,
    IconBatteryComponent,
    IconBreakSystemComponent,
    IconSuspensionSystemComponent,
    IconOilComponent,
    IconTemperatureComponent,
    IconTireComponent,
    IconTuningComponent,
    IconCarWashComponent,
    LoadingModule
],
  providers: [UserService, HistoryService],
})
export class TimelinePageModule {}
