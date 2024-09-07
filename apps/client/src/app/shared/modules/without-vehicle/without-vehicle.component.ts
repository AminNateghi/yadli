import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-without-vehicle',
  templateUrl: './without-vehicle.component.html',
  styleUrls: ['./without-vehicle.component.scss'],
})
export class WithoutVehicleComponent {
  constructor(private router: Router) {}

  handleAddVehicle() {
    this.router.navigate(['vehicle', 'form']);
  }
}
