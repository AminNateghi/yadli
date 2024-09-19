import { Component } from '@angular/core';
import { IconProps } from './icon.directive';

@Component({
  selector: 'app-icon-fine',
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
        d="M7.64,20h8.72a2.19,2.19,0,0,0,2.19-2.18V6.18A2.19,2.19,0,0,0,16.36,4H14.18a.73.73,0,0,0-.73.73,1.45,1.45,0,0,1-2.9,0A.73.73,0,0,0,9.82,4H7.64A2.19,2.19,0,0,0,5.45,6.18V17.82A2.19,2.19,0,0,0,7.64,20Zm-.73-9.45h.64a.73.73,0,0,0,0-1.46H6.91V6.18a.73.73,0,0,1,.73-.73H9.18a2.91,2.91,0,0,0,5.64,0h1.54a.73.73,0,0,1,.73.73V9.09h-.64a.73.73,0,0,0,0,1.46h.64v7.27a.73.73,0,0,1-.73.73H7.64a.73.73,0,0,1-.73-.73Zm2-.73a.73.73,0,0,1,.72-.73H11a.73.73,0,1,1,0,1.46H9.6a.73.73,0,0,1-.72-.73Zm3.42,0A.73.73,0,0,1,13,9.09H14.4a.73.73,0,0,1,0,1.46H13A.73.73,0,0,1,12.3,9.82Z"
      />
    </svg>
  `,
})
export class IconFineComponent extends IconProps {}
