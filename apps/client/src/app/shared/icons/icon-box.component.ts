import { Component } from '@angular/core';
import { IconProps } from './icon.directive';

@Component({
  selector: 'app-icon-box',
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
        d="M12.35,4.09a.73.73,0,0,0-.7,0L5.1,7.73h0a.71.71,0,0,0-.36.62v7.28a.72.72,0,0,0,.37.63l6.54,3.63a.72.72,0,0,0,.71,0l6.55-3.64a.72.72,0,0,0,.37-.63V8.36a.71.71,0,0,0-.36-.62h0ZM7,8.36,12,11.17l1.81-1L8.9,7.28Zm8.33,1,1.77-1L12,5.56l-1.62.9Zm-9.1,5.87V9.6l5.09,2.83V18ZM12.73,18V12.43L17.82,9.6v5.61Z"
      />
    </svg>
  `,
})
export class IconBoxComponent extends IconProps {}
