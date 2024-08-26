import { Component } from '@angular/core';
import { IconProps } from './icon.directive';

@Component({
  selector: 'app-icon-moon',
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
        d="M4.66,11.86a7.49,7.49,0,0,0,13.93,3.83,8.36,8.36,0,0,1-8.45-1.82A8.22,8.22,0,0,1,8.38,5.42,7.57,7.57,0,0,0,4.66,11.86Zm14.8,1.63c.69-.41,1.72,0,1.51.82A9.15,9.15,0,0,1,3,11.86,9.25,9.25,0,0,1,9.84,3c.77-.21,1.2.82.79,1.5a6.75,6.75,0,0,0,.69,8.17A6.85,6.85,0,0,0,19.46,13.49Z"
        [attr.fill]="color"
        stroke-width="0"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  `,
})
export class IconMoonComponent extends IconProps {}
