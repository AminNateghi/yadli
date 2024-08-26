import { Component } from '@angular/core';
import { IconProps } from './icon.directive';

@Component({
  selector: 'app-icon-language',
  standalone: true,
  template: `
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      [attr.width]="size.width"
      [attr.height]="size.height"
    >
      <path
        [attr.fill]="color"
        stroke-width="0"
        d="M5.64,14.74l.44-1.12H8.75l.44,1.12h1.66L8.27,8.63H6.68L4,14.74Zm1.79-4.56.87,2.26H6.54Z"
      />
      <path
        [attr.fill]="color"
        stroke-width="0"
        d="M19.72,4.25H4.28A2.29,2.29,0,0,0,2,6.53V17.47a2.29,2.29,0,0,0,2.28,2.28H19.72A2.28,2.28,0,0,0,22,17.47V6.53A2.28,2.28,0,0,0,19.72,4.25ZM12,18.55H4.28A1.08,1.08,0,0,1,3.2,17.47V6.53A1.08,1.08,0,0,1,4.28,5.45H12v13.1Zm3.78-3.92.91-.91.91.91-.91.91ZM17.7,17l-.91-.91.91-.9.91.9Zm1-1.48-.9-.91.9-.91.91.91Zm-.86-4a.7.7,0,0,0,.64-.29,1.42,1.42,0,0,0,.17-.72,4.49,4.49,0,0,0-.09-.86c-.05-.31-.12-.61-.18-.91l1.42-.36A9.6,9.6,0,0,1,20,9.46a8.47,8.47,0,0,1,.06,1,4.1,4.1,0,0,1-.2,1.36,1.83,1.83,0,0,1-.69,1,2.21,2.21,0,0,1-1.31.35H13.78V11.55"
      />
    </svg>
  `,
})
export class IconLanguageComponent extends IconProps {}
