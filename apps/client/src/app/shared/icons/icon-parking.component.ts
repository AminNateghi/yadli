import { Component } from '@angular/core';
import { IconProps } from './icon.directive';

@Component({
  selector: 'app-icon-parking',
  standalone: true,
  template: `
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      stroke="none"
      viewBox="0 0 24 24"
      [attr.width]="size.width"
      [attr.height]="size.height"
    >
      <path
        [attr.fill]="color"
        d="M6.05,20.5H18A2.55,2.55,0,0,0,20.5,18V6.05A2.55,2.55,0,0,0,18,3.5H6.05A2.55,2.55,0,0,0,3.5,6.05V18A2.55,2.55,0,0,0,6.05,20.5ZM5.2,6.05a.85.85,0,0,1,.85-.85H18a.85.85,0,0,1,.85.85V18a.85.85,0,0,1-.85.85H6.05A.85.85,0,0,1,5.2,18ZM9.45,17.1a.85.85,0,0,0,.85-.85V13.7H12a3.4,3.4,0,0,0,0-6.8H9.45a.85.85,0,0,0-.85.85v8.5A.85.85,0,0,0,9.45,17.1Zm.85-8.5H12A1.7,1.7,0,0,1,12,12H10.3Z"
      />
    </svg>
  `,
})
export class IconParkingComponent extends IconProps {}
