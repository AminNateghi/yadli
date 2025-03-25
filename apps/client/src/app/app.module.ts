import { HTTP_INTERCEPTORS, HttpClientModule, provideHttpClient } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { RouterModule } from '@angular/router';
import { NgxSpinnerModule } from 'ngx-spinner';
import { ToastrModule } from 'ngx-toastr';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { JwtInterceptor } from './infrastructure/interceptor/jwt.Interceptor';
import { HeaderComponent } from './shared/modules/header/header.component';
import { TranslocoRootModule } from './infrastructure/localization/transloco-root.module';
import { LayoutFormModule } from './infrastructure/layouts/layout-form/layout-form.module';
import { LayoutAuthModule } from './infrastructure/layouts/layout-auth/layout-auth.module';
import { LayoutMainModule } from './infrastructure/layouts/layout-main/layout-main.module';

@NgModule({
  declarations: [AppComponent, HeaderComponent],
  imports: [
    BrowserModule,
    HttpClientModule,
    AppRoutingModule,
    RouterModule,
    BrowserAnimationsModule,
    NgxSpinnerModule,
    TranslocoRootModule,
    ToastrModule.forRoot({
      timeOut: 5000,
      positionClass: 'toast-bottom-center',
      preventDuplicates: true,
      iconClasses: {
        success: 'app-toast-success',
        error: 'app-toast-error',
        info: 'app-toast-info',
        warning: 'app-toast-warning',
      },
    }),
    LayoutMainModule,
    LayoutFormModule,
    LayoutAuthModule,
  ],
  providers: [
    // provideHttpClient(),
    { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
