import { Component } from '@angular/core';
import { IconProps } from './icon.directive';

@Component({
  selector: 'app-icon-home',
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
        [attr.fill]="color"
        fill-rule="evenodd"
        clip-rule="evenodd"
        stroke-width="0"
        d="M11.4,3.33a.87.87,0,0,1,1.2,0l7,6.62L21.73,12a.87.87,0,0,1-1.2,1.26l-.7-.67v6.56a1.74,1.74,0,0,1-1.74,1.74H5.91a1.74,1.74,0,0,1-1.74-1.74V12.61l-.7.67A.87.87,0,0,1,2.27,12L4.44,10ZM5.91,11v8.22H9.39V14.83a2.61,2.61,0,1,1,5.22,0v4.34h3.48V11L12,5.16Zm7,8.22V14.83a.87.87,0,1,0-1.74,0v4.34Z"
      />
    </svg>
  `,
})
export class IconHomeComponent extends IconProps {}
