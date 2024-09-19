import { Component } from '@angular/core';
import { IconProps } from './icon.directive';

@Component({
  selector: 'app-icon-toll',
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
        d="M10,6.66h0V6.45a1,1,0,0,0-.95-1H6a1,1,0,0,0-1,.94H5v.21Z"
      />
      <rect
        [attr.fill]="color"
        x="10.89"
        y="8.39"
        width="1.45"
        height="1.96"
      />
      <rect
        [attr.fill]="color"
        x="12.74"
        y="8.39"
        width="1.45"
        height="1.96"
      />
      <path
        [attr.fill]="color"
        d="M8.93,8.39a1.72,1.72,0,0,1,0,2h1.55v-2Z"
      />
      <rect
        [attr.fill]="color"
        x="16.45"
        y="8.39"
        width="1.45"
        height="1.96"
      />
      <rect
        [attr.fill]="color"
        x="14.6"
        y="8.39"
        width="1.45"
        height="1.96"
      />
      <rect
        [attr.fill]="color"
        x="18.31"
        y="8.39"
        width="1.65"
        height="1.96"
      />
      <circle
        [attr.fill]="color"
        cx="7.52"
        cy="9.37"
        r="1.3"
      />
      <path
        [attr.fill]="color"
        d="M7.52,7.66a1.7,1.7,0,0,1,1,.32H10V7.07H5v9.87h5V10.76H8.52a1.71,1.71,0,1,1-1-3.1ZM6,11.93H9v4.16H6Z"
      />
      <path
        [attr.fill]="color"
        d="M4.81,17.34h5.43a.78.78,0,0,1,.77.77h0v.39H4v-.39a.78.78,0,0,1,.77-.77Z"
      />
    </svg>
  `,
})
export class IconTollComponent extends IconProps {}
