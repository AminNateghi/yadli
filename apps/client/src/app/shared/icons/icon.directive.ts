import { Directive, Input } from '@angular/core';

interface IconSize {
  width: string;
  height: string;
}

@Directive()
export abstract class IconProps {
  @Input() color = 'oklch(var(--bc))';
  @Input() size: IconSize = { width: '1.5rem', height: '1.5rem' };
}
