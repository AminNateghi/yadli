import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent {
  title = '';

  constructor(private sharedService: AuthService) {
    this.title = this.sharedService.toolbarTitle();
  }
}
