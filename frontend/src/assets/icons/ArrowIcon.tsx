import { DEFAULT_ICON_COLOR, DEFAULT_ICON_ROTATE, DEFAULT_ICON_SIZE, IconProps } from './_iconInterface';

export const ArrowIcon: React.FC<IconProps> = ({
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
        d='M9 5L15 12L9 19'
        stroke={color}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};
