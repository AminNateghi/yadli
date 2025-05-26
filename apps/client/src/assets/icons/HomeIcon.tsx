import { DEFAULT_ICON_COLOR, DEFAULT_ICON_ROTATE, DEFAULT_ICON_SIZE, IconProps } from './_iconInterface';

export const HomeIcon: React.FC<IconProps> = ({
  color = DEFAULT_ICON_COLOR,
  rotate = DEFAULT_ICON_ROTATE,
  size = DEFAULT_ICON_SIZE,
}) => {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      viewBox='0 0 512 512'
      width={size}
      height={size}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <path
        fill={color}
        d='M512 295.222 256 96.509 0 295.223v-81.019L256 15.491l256 198.714zM448 288v192H320V352H192v128H64V288l192-144z'
      />
    </svg>
  );
};
