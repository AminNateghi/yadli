import { DEFAULT_ICON_COLOR, DEFAULT_ICON_ROTATE, DEFAULT_ICON_SIZE, IconProps } from './_iconInterface';

export const ChatPlusIcon: React.FC<IconProps> = ({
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
        d='M400,733.3
	c184.1,0,333.3-149.2,333.3-333.3c0-184.1-149.2-333.3-333.3-333.3C215.9,66.7,66.7,215.9,66.7,400c0,53.3,12.5,103.7,34.8,148.4
	c5.9,11.9,7.9,25.5,4.5,38.3l-19.9,74.2c-8.6,32.2,20.8,61.7,53.1,53.1l74.2-19.9c12.8-3.4,26.4-1.5,38.3,4.5
	C296.3,720.8,346.7,733.3,400,733.3z'
      />
      <path
        fill='none'
        stroke={color}
        strokeWidth='50'
        strokeLinecap='round'
        d='M500,400H400
	 M400,400H300 M400,400V300 M400,400v100'
      />
    </svg>
  );
};
