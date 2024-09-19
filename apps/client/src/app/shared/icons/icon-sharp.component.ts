import { Component } from '@angular/core';
import { IconProps } from './icon.directive';

@Component({
  selector: 'app-icon-sharp',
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
        [attr.fill]="color"
        fill-rule="evenodd"
        d="M10.12,13.88h3.76V10.12H10.12Zm9.38-3.76V8.25H15.75V4.5H13.88V8.25H10.12V4.5H8.25V8.25H4.5v1.87H8.25v3.76H4.5v1.87H8.25V19.5h1.87V15.75h3.76V19.5h1.87V15.75H19.5V13.88H15.75V10.12Z"
      />
    </svg>
  `,
})
export class IconSharpComponent extends IconProps {}
