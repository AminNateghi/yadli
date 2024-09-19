import { Component } from '@angular/core';
import { IconProps } from './icon.directive';

@Component({
  selector: 'app-icon-umbrella',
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
        d="M12.71,5V4.21a.71.71,0,0,0-1.42,0V5A8.51,8.51,0,0,0,3.5,13.42v.7a.71.71,0,0,0,1.42,0,1.16,1.16,0,0,1,1.24-1.06A1.17,1.17,0,0,1,7.4,14.12a.71.71,0,1,0,1.41,0,1.17,1.17,0,0,1,1.24-1.06,1.16,1.16,0,0,1,1.24,1.06v4.61a.36.36,0,0,1-.71,0v-.35a.71.71,0,1,0-1.41,0v.35a1.77,1.77,0,1,0,3.54,0V14.12A1.16,1.16,0,0,1,14,13.06a1.17,1.17,0,0,1,1.24,1.06.71.71,0,1,0,1.41,0,1.26,1.26,0,0,1,2.48,0,.71.71,0,0,0,1.42,0v-.7A8.51,8.51,0,0,0,12.71,5Zm5.13,6.7a2.7,2.7,0,0,0-1.94.79,2.8,2.8,0,0,0-3.9,0,2.8,2.8,0,0,0-3.9,0,2.7,2.7,0,0,0-1.94-.79,2.91,2.91,0,0,0-1.07.2,7.09,7.09,0,0,1,13.82,0A2.91,2.91,0,0,0,17.84,11.65Z"
      />
    </svg>
  `,
})
export class IconUmbrellaComponent extends IconProps {}
