import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiSelectLanguageComponent } from './select-language.component';
import { TranslocoModule } from '@jsverse/transloco';
import { IconLanguageComponent } from "../../icons/icon-language.component";
import { UserService } from '../../services/user.service';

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
  ],
  providers: [UserService]
})
export class UiSelectLanguageModule { }
