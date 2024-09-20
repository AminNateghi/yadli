import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';
import { DashboardPageComponent } from './ui-page.component';
import { IconArrowComponent } from '../../../shared/icons/icon-arrow.component';
import { IconCloseComponent } from '../../../shared/icons/icon-close.component';
import { IconCostComponent } from '../../../shared/icons/icon-cost.component';
import { IconDollarComponent } from '../../../shared/icons/icon-dollar.component';
import { IconEditComponent } from '../../../shared/icons/icon-edit.component';
import { IconFuelComponent } from '../../../shared/icons/icon-fuel.component';
import { IconGallonComponent } from '../../../shared/icons/icon-gallon.component';
import { IconHomeComponent } from '../../../shared/icons/icon-home.component';
import { IconInfoComponent } from '../../../shared/icons/icon-info.component';
import { IconKmComponent } from '../../../shared/icons/icon-km.component';
import { IconLanguageComponent } from '../../../shared/icons/icon-language.component';
import { IconMenuComponent } from '../../../shared/icons/icon-menu.component';
import { IconPlusComponent } from '../../../shared/icons/icon-plus.component';
import { IconReportComponent } from '../../../shared/icons/icon-report.component';
import { IconRialComponent } from '../../../shared/icons/icon-rial.component';
import { IconSignOutComponent } from '../../../shared/icons/icon-signout.component';
import { IconMoonComponent } from '../../../shared/icons/icon-moon.component';
import { IconSunComponent } from '../../../shared/icons/icon-sun.component';
import { IconTomanComponent } from '../../../shared/icons/icon-toman.component';
import { IconToolsComponent } from '../../../shared/icons/icon-tools.component';
import { IconUserComponent } from '../../../shared/icons/icon-user.component';
import { IconVehicleComponent } from '../../../shared/icons/icon-vehicle.component';
import { IconPercentComponent } from "../../../shared/icons/icon-percent.component";
import { IconSharpComponent } from "../../../shared/icons/icon-sharp.component";
import { IconDropComponent } from "../../../shared/icons/icon-drop.component";
import { IconFineComponent } from "../../../shared/icons/icon-fine.component";
import { IconReimbursementComponent } from "../../../shared/icons/icon-reimbursement.component";
import { IconUmbrellaComponent } from "../../../shared/icons/icon-umbrella.component";
import { IconParkingComponent } from "../../../shared/icons/icon-parking.component";
import { IconTollComponent } from "../../../shared/icons/icon-toll.component";
import { IconIdentityComponent } from "../../../shared/icons/icon-identity.component";
import { IconBoxComponent } from "../../../shared/icons/icon-box.component";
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

const routes: Routes = [
  {
    path: '',
    component: DashboardPageComponent,
  },
];

@NgModule({
  declarations: [DashboardPageComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    IconArrowComponent,
    IconCloseComponent,
    IconCostComponent,
    IconDollarComponent,
    IconEditComponent,
    IconFuelComponent,
    IconGallonComponent,
    IconHomeComponent,
    IconInfoComponent,
    IconKmComponent,
    IconLanguageComponent,
    IconMenuComponent,
    IconPlusComponent,
    IconReportComponent,
    IconRialComponent,
    IconSignOutComponent,
    IconMoonComponent,
    IconSunComponent,
    IconTomanComponent,
    IconToolsComponent,
    IconUserComponent,
    IconVehicleComponent,
    IconPercentComponent,
    IconSharpComponent,
    IconDropComponent,
    IconFineComponent,
    IconReimbursementComponent,
    IconUmbrellaComponent,
    IconParkingComponent,
    IconTollComponent,
    IconIdentityComponent,
    IconBoxComponent,
    IconSnowComponent,
    IconEngineComponent,
    IconBatteryComponent,
    IconBreakSystemComponent,
    IconSuspensionSystemComponent,
    IconOilComponent,
    IconTemperatureComponent,
    IconTireComponent,
    IconTuningComponent,
    IconCarWashComponent
],
})
export class UiPageModule {}
