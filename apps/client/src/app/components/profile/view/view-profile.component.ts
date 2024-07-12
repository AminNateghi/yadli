import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SharedService } from '../../../shared/services/shared.service';
import { UserService } from '../../../shared/services/user.service';
import { IUser } from '@yadli/domain';

@Component({
  selector: 'app-view-profile',
  templateUrl: './view-profile.component.html',
  styleUrls: ['./view-profile.component.scss'],
})
export class ViewProfileComponent implements OnInit {
  user: IUser = {
    name: '',
    email: '',
    mobile: '',
  };

  constructor(
    private router: Router,
    private sharedService: SharedService,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.sharedService.toolbarState.next({ title: 'Profile' });
    this.getData();
  }

  getData() {
    this.userService.info().subscribe((result) => {
      if (result?.success && result?.data) {
        this.user = result.data;
      }
    });
  }

  editClick() {
    this.router.navigate(['profile', 'edit']);
  }

  signoutClick() {
    localStorage.clear();
    this.router.navigate(['']);
  }
}
