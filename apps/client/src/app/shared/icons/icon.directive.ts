import { Directive, Input } from '@angular/core';

@Directive()
export abstract class IconStyle {
  @Input() color = 'oklch(var(--bc))';
}
