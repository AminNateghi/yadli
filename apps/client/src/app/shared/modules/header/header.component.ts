import { Component } from '@angular/core';
import { SharedService } from '../../services/shared.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent {
  title = '';

  constructor(private sharedService: SharedService) {
    this.title = this.sharedService.toolbarTitle();
  }
}
