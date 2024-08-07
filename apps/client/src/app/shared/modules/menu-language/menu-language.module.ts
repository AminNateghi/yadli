import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiMenuLanguageComponent } from './menu-language.component';
import { TranslocoModule } from '@jsverse/transloco';
import { IconLanguageComponent } from "../../icons/icon-language.component";

@NgModule({
  declarations: [
    UiMenuLanguageComponent,
  ],
  imports: [
    CommonModule,
    TranslocoModule,
    IconLanguageComponent
],
  exports: [
    UiMenuLanguageComponent
  ]
})
export class UiMenuLanguageModule { }
