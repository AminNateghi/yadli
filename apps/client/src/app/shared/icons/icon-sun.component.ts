import { Component } from '@angular/core';
import { IconProps } from './icon.directive';

@Component({
  selector: 'app-icon-sun',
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
        [attr.fill]="color"
        stroke-width="0"
        d="M11.17,2.83a.83.83,0,1,1,1.66,0V4.5a.83.83,0,0,1-1.66,0Z"
      />
      <path
        [attr.fill]="color"
        stroke-width="0"
        d="M17,12a5,5,0,1,1-5-5A5,5,0,0,1,17,12ZM8.72,12A3.28,3.28,0,1,0,12,8.72,3.28,3.28,0,0,0,8.72,12Z"
      />
      <path
        [attr.fill]="color"
        stroke-width="0"
        d="M19.07,4.93a.83.83,0,0,0-1.18,0L16.71,6.11a.83.83,0,0,0,1.18,1.18l1.18-1.18A.83.83,0,0,0,19.07,4.93Z"
      />
      <path
        [attr.fill]="color"
        stroke-width="0"
        d="M2.83,12.83a.83.83,0,1,1,0-1.66H4.5a.83.83,0,0,1,0,1.66Z"
      />
      <path
        [attr.fill]="color"
        stroke-width="0"
        d="M4.93,4.93a.83.83,0,0,0,0,1.18L6.11,7.29A.83.83,0,0,0,7.29,6.11L6.11,4.93A.83.83,0,0,0,4.93,4.93Z"
      />
      <path
        [attr.fill]="color"
        stroke-width="0"
        d="M11.17,19.5a.83.83,0,1,1,1.66,0v1.67a.83.83,0,1,1-1.66,0Z"
      />
      <path
        [attr.fill]="color"
        stroke-width="0"
        d="M7.29,16.71a.85.85,0,0,0-1.18,0L4.93,17.89a.83.83,0,1,0,1.18,1.18l1.18-1.18A.85.85,0,0,0,7.29,16.71Z"
      />
      <path
        [attr.fill]="color"
        stroke-width="0"
        d="M19.5,12.83a.83.83,0,0,1,0-1.66h1.67a.83.83,0,0,1,0,1.66Z"
      />
      <path
        [attr.fill]="color"
        stroke-width="0"
        d="M16.71,16.71a.85.85,0,0,0,0,1.18l1.18,1.18a.83.83,0,0,0,1.18-1.18l-1.18-1.18A.85.85,0,0,0,16.71,16.71Z"
      />
    </svg>
  `,
})
export class IconSunComponent extends IconProps {}
