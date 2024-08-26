import { Component } from '@angular/core';
import { IconProps } from './icon.directive';

@Component({
  selector: 'app-icon-edit',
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
        [attr.stroke]="color"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M16.53,10.58,13.42,7.47M4.5,19.5l2.63-.29a4.9,4.9,0,0,0,.63-.1,2.12,2.12,0,0,0,.37-.18,3.65,3.65,0,0,0,.48-.43L18.86,8.25a2.2,2.2,0,0,0-3.11-3.11L5.5,15.39a3.65,3.65,0,0,0-.43.48,2.12,2.12,0,0,0-.18.37,4.9,4.9,0,0,0-.1.63Z"
      />
    </svg>
  `,
})
export class IconEditComponent extends IconProps {}
