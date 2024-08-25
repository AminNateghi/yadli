import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslocoModule } from '@jsverse/transloco';
import { UiNavbarComponent } from './navbar.component';
import { UiSelectLanguageModule } from '../select-language/select-language.module';
import { IconMenuComponent } from '../../icons/icon-menu.component';
import { DrawerMenuModule } from '../drawer-menu/drawer-menu.module';
import { UiSelectVehicleModule } from '../select-vehicle/select-vehicle.module';

@NgModule({
  declarations: [UiNavbarComponent],
  imports: [
    CommonModule,
    TranslocoModule,
    UiSelectLanguageModule,
    IconMenuComponent,
    DrawerMenuModule,
    UiSelectVehicleModule,
  ],
  exports: [UiNavbarComponent],
})
export class UiNavbarModule {}
