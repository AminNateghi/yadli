import { Component } from '@angular/core';
import { IconProps } from './icon.directive';

@Component({
  selector: 'app-icon-identity',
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
        d="M5.4,6A1.81,1.81,0,0,0,3.6,7.8v8.4A1.81,1.81,0,0,0,5.4,18H18.6a1.81,1.81,0,0,0,1.8-1.8V7.8A1.81,1.81,0,0,0,18.6,6Zm0,1.2H18.6a.59.59,0,0,1,.6.6v8.4a.59.59,0,0,1-.6.6H5.4a.59.59,0,0,1-.6-.6V7.8A.59.59,0,0,1,5.4,7.2ZM9,8.4a2.39,2.39,0,0,0-1.67,4.11A3,3,0,0,0,6,15H7.2a1.8,1.8,0,0,1,3.6,0H12a3,3,0,0,0-1.33-2.49A2.39,2.39,0,0,0,9,8.4Zm4.2.6v1.2H18V9ZM9,9.6a1.2,1.2,0,1,1-1.2,1.2A1.19,1.19,0,0,1,9,9.6Zm4.2,1.8v1.2H18V11.4Zm0,2.4V15h3V13.8Z"
      />
    </svg>
  `,
})
export class IconIdentityComponent extends IconProps {}
