import { Component } from '@angular/core';
import { IconProps } from './icon.directive';

@Component({
  selector: 'app-icon-vehicle',
  standalone: true,
  template: `
    <svg
      id="icon"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      [attr.width]="size.width"
      [attr.height]="size.height"
    >
      <path
        [attr.fill]="color"
        [attr.stroke]="color"
        stroke-width="0.5"
        d="M20.57,10.67l-5-1.79L13.52,6.27A1.93,1.93,0,0,0,12,5.57H6.89a2,2,0,0,0-1.59.84L3.56,9A3.2,3.2,0,0,0,3,10.79v5.07a.64.64,0,0,0,.64.64H5a2.56,2.56,0,0,0,5,0h4a2.56,2.56,0,0,0,5,0h1.38a.64.64,0,0,0,.64-.64h0V11.28A.65.65,0,0,0,20.57,10.67ZM7.5,17.14a1.29,1.29,0,1,1,1.29-1.28h0A1.28,1.28,0,0,1,7.5,17.14Zm9,0a1.29,1.29,0,1,1,1.29-1.28h0A1.28,1.28,0,0,1,16.5,17.14Zm3.21-1.92H19a2.56,2.56,0,0,0-5,0H10a2.56,2.56,0,0,0-5,0H4.29V10.79A1.92,1.92,0,0,1,4.62,9.7L6.36,7.14a.66.66,0,0,1,.54-.28H12a.62.62,0,0,1,.49.23l2.18,2.74A.66.66,0,0,0,15,10l4.71,1.69Z"
      />
    </svg>
  `,
})
export class IconVehicleComponent extends IconProps {}
