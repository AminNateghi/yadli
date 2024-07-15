import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiMenuLanguageComponent } from './menu-language.component';
import { TranslocoModule } from '@jsverse/transloco';

@NgModule({
  declarations: [
    UiMenuLanguageComponent,
  ],
  imports: [
    CommonModule,
    TranslocoModule,
  ],
  exports: [
    UiMenuLanguageComponent
  ]
})
export class UiMenuLanguageModule { }
