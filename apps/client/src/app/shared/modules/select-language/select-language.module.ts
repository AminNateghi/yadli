import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiSelectLanguageComponent } from './select-language.component';
import { TranslocoModule } from '@jsverse/transloco';
import { IconLanguageComponent } from "../../icons/icon-language.component";

@NgModule({
  declarations: [
    UiSelectLanguageComponent,
  ],
  imports: [
    CommonModule,
    TranslocoModule,
    IconLanguageComponent
],
  exports: [
    UiSelectLanguageComponent
  ]
})
export class UiSelectLanguageModule { }
