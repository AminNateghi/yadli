import { Component } from '@angular/core';
import { IconProps } from './icon.directive';

@Component({
  selector: 'app-icon-sign-out',
  standalone: true,
  template: `
    <svg
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      [attr.width]="size.width"
      [attr.height]="size.height"
    >
      <path
        [attr.stroke]="color"
        stroke="#000000"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M15.56,16.44,20,12m0,0L15.56,7.56M20,12H9.33M12,16.44A6.74,6.74,0,0,1,11.91,18,2.69,2.69,0,0,1,10,19.91,6.74,6.74,0,0,1,8.44,20H8a6.73,6.73,0,0,1-2.35-.2A2.64,2.64,0,0,1,4.2,18.35,6.73,6.73,0,0,1,4,16V8a6.73,6.73,0,0,1,.2-2.35A2.64,2.64,0,0,1,5.65,4.2,6.73,6.73,0,0,1,8,4h.44A6.74,6.74,0,0,1,10,4.09,2.69,2.69,0,0,1,11.91,6,6.74,6.74,0,0,1,12,7.56"
      />
    </svg>
  `,
})
export class IconSignOutComponent extends IconProps {}
