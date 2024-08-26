import { Component } from '@angular/core';
import { IconProps } from './icon.directive';

@Component({
  selector: 'app-icon-km',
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
        stroke-linejoin="round"
        d="M3.53,16H4.94v2.12H19.06V16h1.41V19.5H3.53ZM5.58,4.5v5.69h0l.46-.76,1.3-1.9H9.79L7.48,10.09l2.63,3.75H7.65L6.08,11.25l-.5.62v2h-2V4.5Zm5.16,9.34V9.55l-.05-2h1.7l.08.86h0a2.25,2.25,0,0,1,.68-.65,2.56,2.56,0,0,1,1.32-.34,2.07,2.07,0,0,1,1.1.29,1.7,1.7,0,0,1,.67.78h0a2.8,2.8,0,0,1,.83-.76A2.34,2.34,0,0,1,18.3,7.4a2,2,0,0,1,1.55.66,3.06,3.06,0,0,1,.62,2.07v3.71H18.52V10.41a2.11,2.11,0,0,0-.22-1.07A.75.75,0,0,0,17.61,9a.84.84,0,0,0-.57.2,1.15,1.15,0,0,0-.33.48l-.06.5v3.69H14.7V10.29a1.71,1.71,0,0,0-.24-1A.79.79,0,0,0,13.74,9a.9.9,0,0,0-.64.23,1.16,1.16,0,0,0-.33.46,1.44,1.44,0,0,0-.08.51v3.67Z"
      />
    </svg>
  `,
})
export class IconKmComponent extends IconProps {}
