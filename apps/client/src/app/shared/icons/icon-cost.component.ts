import { Component } from '@angular/core';
import { IconProps } from './icon.directive';

@Component({
  selector: 'app-icon-cost',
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
        d="M13.9,9.15H11.52a1.43,1.43,0,0,0,0,2.85h1a1.43,1.43,0,0,1,0,2.85H10.1M12,8.2v1m0,5.7v1M17.7,12h0M6.3,12h0M2.5,8.39v7.22a4.64,4.64,0,0,0,.21,2,1.85,1.85,0,0,0,.83.83,4.64,4.64,0,0,0,2,.21H18.46a4.64,4.64,0,0,0,2-.21,1.85,1.85,0,0,0,.83-.83,4.64,4.64,0,0,0,.21-2V8.39a4.64,4.64,0,0,0-.21-2,1.85,1.85,0,0,0-.83-.83,4.64,4.64,0,0,0-2-.21H5.54a4.64,4.64,0,0,0-2,.21,1.85,1.85,0,0,0-.83.83A4.64,4.64,0,0,0,2.5,8.39ZM18.17,12a.47.47,0,1,1-.47-.48A.48.48,0,0,1,18.17,12ZM6.77,12a.48.48,0,0,1-.47.48.48.48,0,0,1,0-1A.48.48,0,0,1,6.77,12Z"
        [attr.stroke]="color"
        stroke-width="1.7"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  `,
})
export class IconCostComponent extends IconProps {}
