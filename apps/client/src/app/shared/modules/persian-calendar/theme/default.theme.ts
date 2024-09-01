import { IDatepickerTheme } from '../interface';

export const defaultTheme: IDatepickerTheme = {
  border: 'var(--fallback-bc,oklch(var(--bc)/0.2))',
  timeBorder: 'transparent',

  background: 'var(--alert-bg)',
  text: 'var(--fallback-bc,oklch(var(--bc)/1))',

  hoverBackground: 'var(--fallback-bc,oklch(var(--bc)/0.2))',
  hoverText: 'var(--fallback-bc,oklch(var(--bc)/1))',

  disabledBackground: 'transparent',
  disabledText: 'var(--fallback-s,oklch(var(--bc)/.2))',

  selectedBackground: 'var(--fallback-s,oklch(var(--s)/1))',
  selectedText: 'var(oklch(var(--sc)/var(--tw-text-opacity)))',

  todayBackground: 'var(--fallback-bc,oklch(var(--bc)/0.2))',
  todayText: 'var(--fallback-pc,oklch(var(--pc)/var(--tw-text-opacity)))',

  otherMonthBackground: 'rgba(0, 0, 0, 0)',
  otherMonthText: 'var(--fallback-s,oklch(var(--bc)/.6))'
};
