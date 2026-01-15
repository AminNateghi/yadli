import { DEFAULT_ICON_COLOR, DEFAULT_ICON_ROTATE, DEFAULT_ICON_SIZE, IconProps } from './_iconInterface';

export const CarIcon: React.FC<IconProps> = ({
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
        fill='none'
        stroke={color}
        strokeWidth='50'
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeMiterlimit='133.3333'
        d='
	M333.3,166.7v200 M133.3,366.7l11.1-66.3c7.9-47.5,11.9-71.2,23.7-89.1c10.4-15.7,25.1-28.1,42.3-35.9c19.5-8.8,43.6-8.8,91.8-8.8
	h112.2c31.3,0,47,0,61.2,4.3c12.6,3.8,24.3,10.1,34.4,18.4c11.5,9.4,20.2,22.5,37.5,48.5l85.8,128.8 M129,566.7h-9
	c-18.7,0-28,0-35.1-3.6c-6.3-3.2-11.4-8.3-14.6-14.6c-3.6-7.1-3.6-16.5-3.6-35.1v-40c0-37.3,0-56,7.3-70.3
	c6.4-12.5,16.6-22.7,29.1-29.1c14.3-7.3,32.9-7.3,70.3-7.3h400c24.8,0,37.2,0,47.5,1.6c57.1,9,101.8,53.8,110.8,110.8
	c1.6,10.4,1.6,22.8,1.6,47.5c0,6.2,0,9.3-0.4,11.9c-2.3,14.3-13.4,25.5-27.7,27.7c-2.6,0.4-5.7,0.4-11.9,0.4H674'
      />
      <g id='Layer_2'>
        <ellipse
          transform='matrix(0.7071 -0.7071 0.7071 0.7071 -240.6657 551.5654)'
          opacity='0.5'
          fill='none'
          stroke={color}
          strokeWidth='50'
          strokeLinecap='round'
          strokeLinejoin='round'
          strokeMiterlimit='133.3333'
          cx='545.5'
          cy='566.3'
          rx='66.7'
          ry='66.7'
        />

        <ellipse
          transform='matrix(0.9871 -0.1602 0.1602 0.9871 -87.421 48.3509)'
          opacity='0.5'
          fill='none'
          stroke={color}
          strokeWidth='50'
          strokeLinecap='round'
          strokeLinejoin='round'
          strokeMiterlimit='133.3333'
          cx='256.2'
          cy='566.4'
          rx='66.7'
          ry='66.7'
        />
      </g>
    </svg>
  );
};
