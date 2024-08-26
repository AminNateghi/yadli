import { Component } from '@angular/core';
import { IconProps } from './icon.directive';

@Component({
  selector: 'app-icon-tools',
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
        stroke-width="1.3"
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M7.2,7.55l3.6,3.6M7.2,7.55H4.8L4,5.15l.8-.8,2.4.8ZM17.81,4.94l-2.1,2.11a2,2,0,0,0-.54.65.85.85,0,0,0,0,.5,2.05,2.05,0,0,0,.54.66l.18.19a2.13,2.13,0,0,0,.66.53.85.85,0,0,0,.5,0,2.13,2.13,0,0,0,.66-.53l2-2a4.4,4.4,0,0,1-4.07,6.07,4.91,4.91,0,0,1-.86-.08A3.26,3.26,0,0,0,14,13a.88.88,0,0,0-.3.1,2.12,2.12,0,0,0-.41.37L7.6,19.15a1.7,1.7,0,0,1-2.4-2.4L10.93,11a2.47,2.47,0,0,0,.37-.42.8.8,0,0,0,.09-.3,3.26,3.26,0,0,0-.11-.7,4.91,4.91,0,0,1-.08-.86,4.4,4.4,0,0,1,4.4-4.4A4.48,4.48,0,0,1,17.81,4.94ZM12,14.75l4.4,4.4a1.7,1.7,0,1,0,2.4-2.4l-3.62-3.62a3.68,3.68,0,0,1-.75-.14.91.91,0,0,0-.88.21Z"
      />
    </svg>
  `,
})
export class IconToolsComponent extends IconProps {}
