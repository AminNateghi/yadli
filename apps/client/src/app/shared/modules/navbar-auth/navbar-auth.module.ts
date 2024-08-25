import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslocoModule } from '@jsverse/transloco';
import { UiNavbarAuthComponent } from './navbar-auth.component';
import { UiSelectLanguageModule } from '../select-language/select-language.module';
import { UiSelectThemeModule } from '../select-theme/theme-controller.module';

@NgModule({
  declarations: [
    UiNavbarAuthComponent,
  ],
  imports: [
    CommonModule,
    TranslocoModule,
    UiSelectThemeModule,
    UiSelectLanguageModule
  ],
  exports: [
    UiNavbarAuthComponent
  ]
})
export class UiNavbarAuthModule { }
