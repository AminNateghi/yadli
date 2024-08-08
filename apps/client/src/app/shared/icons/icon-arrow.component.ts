import { Component, Input, OnInit } from '@angular/core';
import { IconStyle } from './icon.directive';

type Direction = 'left' | 'right' | 'top' | 'bottom';

@Component({
  selector: 'app-icon-arrow',
  standalone: true,
  styles: `
  .rotateLeft {
    rotate: 0deg;
  }
  .rotateRight {
    rotate: 180deg;
  }
  .rotateTop {
    rotate: 90deg;
  }
  .rotateBottom {
    rotate: -90deg;
  }
  `,
  template: `
    <svg
      class="w-6 h-6 {{ rotate }}"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M19 12H5M5 12L12 19M5 12L12 5"
        [attr.stroke]="color"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  `,
})
export class IconArrowComponent extends IconStyle implements OnInit {
  @Input() direction: Direction = 'left';

  rotate = 'rotateLeft';

  ngOnInit(): void {
    if (this.direction == 'left') this.rotate = 'rotateLeft';
    if (this.direction == 'right') this.rotate = 'rotateRight';
    if (this.direction == 'top') this.rotate = 'rotateTop';
    if (this.direction == 'bottom') this.rotate = 'rotateBottom';
  }
}
