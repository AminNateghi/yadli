import { Component } from '@angular/core';
import { IconProps } from './icon.directive';

@Component({
  selector: 'app-icon-engine',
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
        d="M19.71,18.7A.7.7,0,0,1,19,18V11.14a.7.7,0,0,1,1.4,0V18A.7.7,0,0,1,19.71,18.7Zm-2.57,0H10.29a.72.72,0,0,1-.59-.31L8.2,16.13H6.86a.7.7,0,0,1-.7-.7V12.7H5v1.87a.7.7,0,1,1-1.4,0V9.43a.7.7,0,0,1,1.4,0V11.3H6.16V8.57a.7.7,0,0,1,.7-.7H13V6.7H11.14a.7.7,0,0,1,0-1.4h5.15a.7.7,0,0,1,0,1.4H14.41V7.87h1a.71.71,0,0,1,.49.21l1.72,1.71a.7.7,0,0,1,.2.5V18A.7.7,0,0,1,17.14,18.7Zm-6.48-1.4h5.78V10.58l-1.3-1.31H7.56v5.46h1a.7.7,0,0,1,.58.31Zm3.92-4.6a.7.7,0,0,1-.7-.7.69.69,0,0,1,.69-.7h0a.7.7,0,0,1,0,1.4ZM12,12.7a.7.7,0,0,1-.71-.7.7.7,0,0,1,.7-.7h0a.7.7,0,0,1,0,1.4Zm-2.57,0a.7.7,0,0,1-.71-.7.7.7,0,0,1,.7-.7h0a.7.7,0,0,1,0,1.4Z"
      />
    </svg>
  `,
})
export class IconEngineComponent extends IconProps {}
