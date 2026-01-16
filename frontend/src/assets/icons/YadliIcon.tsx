import { DEFAULT_ICON_COLOR, DEFAULT_ICON_ROTATE, DEFAULT_ICON_SIZE, IconProps } from './_iconInterface';

export const YadliIcon: React.FC<IconProps> = ({
  color = DEFAULT_ICON_COLOR,
  rotate = DEFAULT_ICON_ROTATE,
  size = DEFAULT_ICON_SIZE,
}) => {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      viewBox='0 0 800 800'
      width={size}
      height={size}
      fill='none'
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <path
        opacity='0.5'
        fill='none'
        stroke={color}
        strokeWidth='50'
        strokeMiterlimit='133.3333'
        enableBackground='new    '
        d='
	M66.7,400c0-157.1,0-235.7,48.8-284.5C164.3,66.7,242.9,66.7,400,66.7c157.1,0,235.7,0,284.5,48.8c48.8,48.8,48.8,127.4,48.8,284.5
	c0,157.1,0,235.7-48.8,284.5c-48.8,48.8-127.4,48.8-284.5,48.8c-157.1,0-235.7,0-284.5-48.8C66.7,635.7,66.7,557.1,66.7,400z'
      />
      <path
        fill='none'
        stroke={color}
        strokeWidth='50'
        strokeLinecap='round'
        strokeMiterlimit='133.3333'
        d='M292.4,346.5
	C264,403.3,275.2,468,317,501.8c56.4,45.6,163.2,15.6,189-19c19.8-26.6,20.1-51.3-7.5-68.8c-25.8-16.4-67.5,14.4-92.4-19.4
	c-27.9-38,10.8-96,43.2-107.3c35.6-12.4,56.6,0,56.6,0'
      />
    </svg>
  );
};
