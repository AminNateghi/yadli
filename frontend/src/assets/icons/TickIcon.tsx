import { DEFAULT_ICON_COLOR, DEFAULT_ICON_ROTATE, DEFAULT_ICON_SIZE, IconProps } from './_iconInterface';

export const TickIcon: React.FC<IconProps> = ({
  color = DEFAULT_ICON_COLOR,
  rotate = DEFAULT_ICON_ROTATE,
  size = DEFAULT_ICON_SIZE,
}) => {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      viewBox='0 0 24 24'
      width={size}
      height={size}
      fill='none'
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <path
        opacity='0.5'
        d='M2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12Z'
        stroke={color}
        strokeWidth='1.5'
      />
      <path
        d='M8.5 12.5L10.5 14.5L15.5 9.5'
        stroke={color}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};
