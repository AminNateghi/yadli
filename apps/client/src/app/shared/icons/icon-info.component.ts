import { Component } from '@angular/core';
import { IconProps } from './icon.directive';

@Component({
  selector: 'app-icon-info',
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
        d="M12,21a8.94,8.94,0,0,1-3.5-.71A9.05,9.05,0,0,1,3.71,15.5a9,9,0,0,1,0-7A9.05,9.05,0,0,1,8.5,3.71a9,9,0,0,1,7,0A9.05,9.05,0,0,1,20.29,8.5a9,9,0,0,1,0,7,9.05,9.05,0,0,1-4.79,4.79A8.94,8.94,0,0,1,12,21ZM12,4.8A7.2,7.2,0,1,0,19.2,12,7.21,7.21,0,0,0,12,4.8Zm0,11.7a.9.9,0,0,1-.9-.9V11.1a.9.9,0,1,1,1.8,0v4.5A.9.9,0,0,1,12,16.5Zm0-7.11a.89.89,0,0,1-.9-.9V8.4a.9.9,0,0,1,.9-.9H12a.9.9,0,0,1,.9.9v.09a.89.89,0,0,1-.89.9Z"
        [attr.fill]="color"
        stroke-width="0"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  `,
})
export class IconInfoComponent extends IconProps {}
