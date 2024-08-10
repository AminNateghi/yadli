import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslocoModule } from '@jsverse/transloco';
import { StaticsPageComponent } from './statics-page.component';
import { IconFuelComponent } from "../../../shared/icons/icon-fuel.component";
import { HistoryService } from '../../../shared/services/history.service';

const routes: Routes = [
  {
    path: '',
    component: StaticsPageComponent
  },
];

@NgModule({
  declarations: [
    StaticsPageComponent,
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    FormsModule,
    ReactiveFormsModule,
    TranslocoModule,
    IconFuelComponent
],
  providers: [
    HistoryService
  ]
})
export class StaticsPageModule { }
