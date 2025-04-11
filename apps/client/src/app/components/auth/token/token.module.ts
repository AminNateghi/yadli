import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslocoModule } from '@jsverse/transloco';
import { TokenComponent } from './token.component';
import { AuthenticationService } from '../../../shared/services/authentication.service';

@NgModule({
  declarations: [TokenComponent],
  imports: [CommonModule, FormsModule, ReactiveFormsModule, TranslocoModule],
  exports: [TokenComponent],
  providers: [AuthenticationService],
})
export class TokenModule {}
