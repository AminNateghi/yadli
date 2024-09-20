import { Component } from '@angular/core';
import { IconProps } from './icon.directive';

@Component({
  selector: 'app-icon-tuning',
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
        d="M19.79,14.83h-.1L18.37,6.28V4.21a.7.7,0,0,0-.7-.71H6.33a.71.71,0,0,0-.71.71V6.28L4.31,14.83h-.1a.71.71,0,0,0-.71.71v2.13a.71.71,0,0,0,.71.71H6.33v1.41A.71.71,0,0,0,7,20.5H17a.71.71,0,0,0,.71-.71V18.38h2.12a.71.71,0,0,0,.71-.71V15.54A.71.71,0,0,0,19.79,14.83ZM7,4.92H17v.7H7ZM6.94,7H17.06l1.2,7.79H5.74Zm9.31,12H7.75v-.71h8.5v.71ZM19.08,17H4.92v-.71H19.08Z"
      />
      <path
        [attr.fill]="color"
        d="M15.53,8.36a.7.7,0,0,0-.8-.6.71.71,0,0,0-.6.8l.71,5a.72.72,0,0,0,.8.6.71.71,0,0,0,.6-.8Z"
      />
      <path
        [attr.fill]="color"
        d="M9.27,7.76a.7.7,0,0,0-.8.6l-.71,4.93a.71.71,0,0,0,1.4.2l.71-4.93A.71.71,0,0,0,9.27,7.76Z"
      />
      <path
        [attr.fill]="color"
        d="M12,7.75a.71.71,0,0,0-.71.71v5a.71.71,0,0,0,1.42,0v-5A.71.71,0,0,0,12,7.75Z"
      />
    </svg>
  `,
})
export class IconTuningComponent extends IconProps {}
