import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslocoModule } from '@jsverse/transloco';
import { DashboardPageComponent } from './dashboard-page.component';
import { LoadingModule } from '../../../shared/modules/loading/loading.module';
import { YlSliderModule } from '../../../shared/modules/yl-slider/slider.module';
import { DashboardService } from '../../../shared/services/dashboard.service';
import { IconKmComponent } from '../../../shared/icons/icon-km.component';
import { IconTomanComponent } from '../../../shared/icons/icon-toman.component';
import { IconGallonComponent } from '../../../shared/icons/icon-gallon.component';
import { IconFuelComponent } from '../../../shared/icons/icon-fuel.component';
import { SharedPipeModule } from '../../../shared/shared-pipe.module';
import { WithoutVehicleModule } from '../../../shared/modules/without-vehicle/without-vehicle.module';
import { IconSharpComponent } from "../../../shared/icons/icon-sharp.component";
import { IconDropComponent } from "../../../shared/icons/icon-drop.component";
import { IconFineComponent } from "../../../shared/icons/icon-fine.component";
import { IconReimbursementComponent } from "../../../shared/icons/icon-2reimbursement.component";
import { IconUmbrellaComponent } from "../../../shared/icons/icon-umbrella.component";
import { IconParkingComponent } from "../../../shared/icons/icon-parking.component";
import { IconTollComponent } from "../../../shared/icons/icon-toll.component";
import { IconIdentityComponent } from "../../../shared/icons/icon-identity.component";
import { IconBoxComponent } from "../../../shared/icons/icon-box.component";
import { IconPercentComponent } from "../../../shared/icons/icon-percent.component";

const routes: Routes = [
  {
    path: '',
    component: DashboardPageComponent,
  },
];

@NgModule({
  declarations: [DashboardPageComponent, ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    FormsModule,
    ReactiveFormsModule,
    LoadingModule,
    YlSliderModule,
    TranslocoModule,
    SharedPipeModule,
    WithoutVehicleModule,
    IconKmComponent,
    IconTomanComponent,
    IconGallonComponent,
    IconFuelComponent,
    IconSharpComponent,
    IconDropComponent,
    IconFineComponent,
    IconReimbursementComponent,
    IconUmbrellaComponent,
    IconParkingComponent,
    IconTollComponent,
    IconIdentityComponent,
    IconBoxComponent,
    IconPercentComponent
],
  providers: [DashboardService],
})
export class DashboardPageModule {}
