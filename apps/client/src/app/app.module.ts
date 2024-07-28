import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { RouterModule } from '@angular/router';
import { NgxSpinnerModule } from 'ngx-spinner';
import { ToastrModule } from 'ngx-toastr';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { JwtInterceptor } from './infrastructure/interceptor/jwt.Interceptor';
import { LayoutAuthComponent } from './infrastructure/layouts/layout-auth/layout-auth.component';
import { LayoutMainComponent } from './infrastructure/layouts/layout-main/layout-main.component';
import { HeaderComponent } from './shared/modules/header/header.component';
import { TranslocoRootModule } from './infrastructure/localization/transloco-root.module';
import { UiNavbarModule } from './shared/modules/navbar/navbar.module';
import { UiNavbarBottomComponent } from './shared/modules/navbar-bottom/navbar-bottom.component';
import { IconHomeComponent } from "./shared/icons/icon-home.component";
import { UiNavbarAuthModule } from './shared/modules/navbar-auth/navbar-auth.module';
import { IconPlusComponent } from "./shared/icons/icon-plus.component";
import { IconReportComponent } from "./shared/icons/icon-report.component";
import { IconVehicleComponent } from "./shared/icons/icon-vehicle.component";

@NgModule({
  declarations: [LayoutAuthComponent, LayoutMainComponent, AppComponent, HeaderComponent, UiNavbarBottomComponent],
  imports: [
    BrowserModule,
    AppRoutingModule,
    RouterModule,
    BrowserAnimationsModule,
    HttpClientModule,
    NgxSpinnerModule,
    TranslocoRootModule,
    ToastrModule.forRoot({
        timeOut: 7000,
        positionClass: 'toast-bottom-center',
        preventDuplicates: true,
    }),
    UiNavbarModule,
    UiNavbarAuthModule,
    IconHomeComponent,
    IconPlusComponent,
    IconReportComponent,
    IconVehicleComponent
],
  providers: [{ provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true }],
  bootstrap: [AppComponent],
})
export class AppModule {}
