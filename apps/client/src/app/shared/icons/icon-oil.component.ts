import { Component } from '@angular/core';
import { IconProps } from './icon.directive';

@Component({
  selector: 'app-icon-oil',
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
        d="M19.72,10.28a.75.75,0,0,0,1.06-1.06L20,8.47a.76.76,0,0,0-1-.07l-.69.51L13.88,11,13.2,9.45A.76.76,0,0,0,12.51,9H6a.72.72,0,0,0-.54.24L4.17,8.38a.75.75,0,1,0-.84,1.24L5.25,10.9V15a.76.76,0,0,0,.75.75h9.23a.77.77,0,0,0,.63-.34l3.45-5.33.12-.09Zm-4.9,4H6.75V10.5H12l.79,1.8a.75.75,0,0,0,1,.38l2.89-1.34Z"
      />
      <path
        [attr.fill]="color"
        d="M20.25,11.25a.76.76,0,0,0-.75.75v.75a.75.75,0,0,0,1.5,0V12A.76.76,0,0,0,20.25,11.25Z"
      />
    </svg>
  `,
})
export class IconOilComponent extends IconProps {}
