import { Component } from '@angular/core';
import { IconProps } from './icon.directive';

@Component({
  selector: 'app-icon-menu',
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
        d="M4,12H20M4,6.67H20M4,17.33H20"
        [attr.stroke]="color"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  `,
})
export class IconMenuComponent extends IconProps {}
