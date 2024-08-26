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
  ],
})
export class UiPageModule {}
