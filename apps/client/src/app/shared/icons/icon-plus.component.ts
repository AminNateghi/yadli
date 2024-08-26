import { Component } from '@angular/core';
import { IconProps } from './icon.directive';

@Component({
  selector: 'app-icon-plus',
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
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2"
        d="M12,4.5V12m0,0v7.5M12,12h7.5M12,12H4.5"
      />
    </svg>
  `,
})
export class IconPlusComponent extends IconProps {}
