import { Component } from '@angular/core';
import { IconProps } from './icon.directive';

@Component({
  selector: 'app-icon-percent',
  standalone: true,
  template: `
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      stroke="transparent"
      viewBox="0 0 24 24"
      [attr.width]="size.width"
      [attr.height]="size.height"
    >
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        [attr.fill]="color"
        d="M7.76,5.88A1.89,1.89,0,1,0,9.65,7.76,1.89,1.89,0,0,0,7.76,5.88ZM4,7.76a3.77,3.77,0,1,1,3.76,3.77A3.77,3.77,0,0,1,4,7.76Zm12.24,6.59a1.89,1.89,0,1,0,1.88,1.89A1.89,1.89,0,0,0,16.24,14.35Zm-3.77,1.89A3.77,3.77,0,1,1,16.24,20,3.77,3.77,0,0,1,12.47,16.24Zm6.31-9.69a.94.94,0,1,0-1.33-1.33L5.22,17.45a.94.94,0,1,0,1.33,1.33Z"
      />
    </svg>
  `,
})
export class IconPercentComponent extends IconProps {}
