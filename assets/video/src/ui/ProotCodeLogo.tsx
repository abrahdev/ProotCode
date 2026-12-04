import React, { useId } from 'react';
import { SIGNAL_RED, WHITE } from './theme';

export interface ProotCodeLogoProps {
  size?: number;
  splitProgress?: number;
  roundedRadius?: number;
  style?: React.CSSProperties;
}

export const ProotCodeLogo: React.FC<ProotCodeLogoProps> = ({
  size = 120,
  splitProgress = 1,
  roundedRadius = 230,
  style,
}) => {
  const uid = useId().replace(/:/g, '');
  const topClipId = `proot-top-${uid}`;
  const bottomClipId = `proot-bottom-${uid}`;

  const clampedSplit = Math.max(0, Math.min(1.5, splitProgress));
  const offset = 30 * splitProgress;
  const halfGap = 22 * Math.max(0, Math.min(1, clampedSplit));
  const topHeight = 512 - halfGap;
  const bottomY = 512 + halfGap;
  const bottomHeight = 1024 - bottomY;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1024 1024"
      width={size}
      height={size}
      style={{ display: 'block', flexShrink: 0, ...style }}
    >
      <defs>
        <clipPath id={topClipId}>
          <rect x={0} y={0} width={1024} height={topHeight} />
        </clipPath>
        <clipPath id={bottomClipId}>
          <rect x={0} y={bottomY} width={1024} height={bottomHeight} />
        </clipPath>
      </defs>
      <rect width={1024} height={1024} rx={roundedRadius} fill={SIGNAL_RED} />
      <g transform={`translate(${offset}, 0)`}>
        <g clipPath={`url(#${topClipId})`}>
          <polygon points="237,824 387,824 787,200 637,200" fill={WHITE} />
        </g>
      </g>
      <g transform={`translate(${-offset}, 0)`}>
        <g clipPath={`url(#${bottomClipId})`}>
          <polygon points="237,824 387,824 787,200 637,200" fill={WHITE} />
        </g>
      </g>
    </svg>
  );
};
