import { Component } from '@angular/core';
import { IconStyle } from './icon.directive';

@Component({
  selector: 'app-icon-plus',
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
        [attr.stroke]="color"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2"
        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
      ></path>
    </svg>
  `,
})
export class IconPlusComponent extends IconStyle {}
