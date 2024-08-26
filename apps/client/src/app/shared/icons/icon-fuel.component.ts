import { Component } from '@angular/core';
import { IconProps } from './icon.directive';

@Component({
  selector: 'app-icon-fuel',
  standalone: true,
  template: `
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      [attr.width]="size.width"
      [attr.height]="size.height"
    >
      <path
        d="M5.2,6.47a.86.86,0,0,1,.85-.85h6a.86.86,0,0,1,.85.85v13.6H5.2Z"
        [attr.stroke]="color"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M12.85,12H17.1v6.38a1.7,1.7,0,0,0,1.7,1.69h0a1.7,1.7,0,0,0,1.7-1.69V9.88m-3.82-6,2.55,2.26m0,0L20.5,7.32V9.88M19.23,6.19V9.88H20.5"
        [attr.stroke]="color"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M14.55,20.07H3.5"
        [attr.stroke]="color"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M10.3,9H7.75"
        [attr.stroke]="color"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  `,
})
export class IconFuelComponent extends IconProps {}
