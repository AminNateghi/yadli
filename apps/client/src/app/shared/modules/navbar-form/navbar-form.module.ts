import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslocoModule } from '@jsverse/transloco';
import { UiNavbarFormComponent } from './navbar-form.component';
import { UiSelectLanguageModule } from '../select-language/select-language.module';
import { IconMenuComponent } from '../../icons/icon-menu.component';
import { IconArrowComponent } from '../../icons/icon-arrow.component';
import { DrawerMenuModule } from "../drawer-menu/drawer-menu.module";

@NgModule({
  declarations: [UiNavbarFormComponent],
  imports: [
    CommonModule,
    TranslocoModule,
    UiSelectLanguageModule,
    IconMenuComponent,
    IconArrowComponent,
    DrawerMenuModule
],
  exports: [UiNavbarFormComponent],
})
export class UiNavbarFormModule {}
