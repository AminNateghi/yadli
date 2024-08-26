import { Component } from '@angular/core';
import { IconProps } from './icon.directive';

@Component({
  selector: 'app-icon-report',
  standalone: true,
  template: `
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      [attr.width]="size.width"
      [attr.height]="size.height"
    >
      <path
        [attr.stroke]="color"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2"
        d="M9.33,11.11v8m0-8H5.42a2.1,2.1,0,0,0-.93.1.82.82,0,0,0-.39.39,2.13,2.13,0,0,0-.1.93v6.58H9.33m0-8V6.31a2.15,2.15,0,0,1,.1-.94A.89.89,0,0,1,9.82,5a2.15,2.15,0,0,1,.94-.1h2.48a2.15,2.15,0,0,1,.94.1.89.89,0,0,1,.39.38,2.15,2.15,0,0,1,.1.94V8.44M9.33,19.11h5.34m0,0H20V9.87a2.15,2.15,0,0,0-.1-.94.89.89,0,0,0-.38-.39,2.15,2.15,0,0,0-.94-.1H14.67m0,10.67V8.44"
      />
    </svg>
  `,
})
export class IconReportComponent extends IconProps {}
