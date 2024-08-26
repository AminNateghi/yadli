import { Component } from '@angular/core';
import { IconProps } from './icon.directive';

@Component({
  selector: 'app-icon-user',
  standalone: true,
  template: `
    <svg
      class="w-6 h-6"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12,14.69A8.78,8.78,0,0,0,5,18.2c-.34.46-.52.69-.51,1a1,1,0,0,0,.34.69c.25.19.59.19,1.26.19H17.9c.67,0,1,0,1.26-.19a1,1,0,0,0,.34-.69c0-.31-.17-.54-.51-1A8.78,8.78,0,0,0,12,14.69Z"
        [attr.stroke]="color"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M12,12A4,4,0,1,0,8,8,4,4,0,0,0,12,12Z"
        [attr.stroke]="color"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  `,
})
export class IconUserComponent extends IconProps {}
