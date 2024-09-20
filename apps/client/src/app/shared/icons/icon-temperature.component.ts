import { Component } from '@angular/core';
import { IconProps } from './icon.directive';

@Component({
  selector: 'app-icon-temperature',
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
        d="M14.83,13.08V6.33a2.83,2.83,0,1,0-5.66,0v6.75a4.25,4.25,0,1,0,5.66,0Zm0,3.71A2.84,2.84,0,1,1,10.3,14l.28-.21V6.33a1.42,1.42,0,0,1,2.84,0v7.52l.33.17A2.87,2.87,0,0,1,14.79,16.79Z"
      />
      <path
        [attr.fill]="color"
        d="M12.71,15V9.88a.71.71,0,0,0-1.42,0V15a1.44,1.44,0,0,0-.71,1.23,1.42,1.42,0,0,0,2.84,0A1.44,1.44,0,0,0,12.71,15Z"
      />
    </svg>
  `,
})
export class IconTemperatureComponent extends IconProps {}
