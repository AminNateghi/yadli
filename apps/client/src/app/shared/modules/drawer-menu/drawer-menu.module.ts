import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslocoModule } from '@jsverse/transloco';
import { DrawerMenuComponent } from './drawer-menu.component';
import { IconMenuComponent } from '../../icons/icon-menu.component';
import { UserService } from '../../services/user.service';
import { IconUserComponent } from "../../icons/icon-user.component";

@NgModule({
  declarations: [DrawerMenuComponent],
  imports: [CommonModule, IconMenuComponent, TranslocoModule, IconUserComponent],
  exports: [DrawerMenuComponent],
  providers: [UserService],
})
export class DrawerMenuModule {}
