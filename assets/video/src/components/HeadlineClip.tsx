import React from 'react';
import {
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  EASE_APPLE_OUT,
  EASE_TEXT_ENTER,
  EASE_TEXT_EXIT,
} from '../motion';
import { FONT_DISPLAY, INK } from '../ui/theme';

export type HeadlineClipProps = {
  readonly children?: React.ReactNode;
  readonly style?: React.CSSProperties;
  readonly top?: number;
  readonly holdEnd?: boolean;
  readonly exitDuration?: number;
};

const HeadlineClipInner: React.FC<HeadlineClipProps> = ({
  children,
  style,
  top = 78,
  holdEnd = false,
  exitDuration = 6,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const enterDuration = Math.min(
    10,
    Math.max(5, Math.floor(durationInFrames * 0.34)),
  );
  const effectiveExit = Math.min(
    exitDuration,
    Math.max(4, Math.floor(durationInFrames * 0.28)),
  );
  const exitStart = Math.max(enterDuration, durationInFrames - effectiveExit);

  const enterProgress = interpolate(frame, [0, enterDuration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_TEXT_ENTER,
  });

  const enterOpacity = interpolate(
    frame,
    [0, Math.max(3, enterDuration * 0.45)],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: EASE_APPLE_OUT,
    },
  );

  const exitProgress = holdEnd
    ? 0
    : interpolate(frame, [exitStart, durationInFrames], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: EASE_TEXT_EXIT,
      });

  const translateYPercent = (1 - enterProgress) * 105;
  const liftPx = -exitProgress * 28;
  const enterScale = interpolate(enterProgress, [0, 1], [0.96, 1]);
  const exitScale = interpolate(exitProgress, [0, 1], [1, 0.985]);
  const animScale = enterScale * exitScale;
  const animOpacity = enterOpacity * (1 - exitProgress);
  const baseOpacity = typeof style?.opacity === 'number' ? style.opacity : 1;

  return (
    <div
      style={{
        position: 'absolute',
        top,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        paddingTop: 6,
        paddingBottom: 14,
        pointerEvents: 'none',
        zIndex: 20,
      }}
    >
      <div
        style={{
          fontFamily: FONT_DISPLAY,
          fontSize: 82,
          fontWeight: 800,
          color: INK,
          letterSpacing: '-0.04em',
          lineHeight: 1.04,
          textAlign: 'center',
          willChange: 'transform, opacity',
          ...style,
          opacity: baseOpacity * animOpacity,
          transform: `translate3d(0, calc(${translateYPercent}% + ${liftPx}px), 0) scale(${animScale})`,
        }}
      >
        {children}
      </div>
    </div>
  );
};

export const HeadlineClip = Interactive.create({
  Component: HeadlineClipInner,
  layout: 'none',
  schema: {
    ...Interactive.textSchema,
    ...Interactive.childrenSchema,
    top: {
      type: 'number',
      default: 78,
      min: 0,
      max: 600,
      step: 2,
      description: 'Top offset (px)',
      hiddenFromList: false,
    },
    holdEnd: {
      type: 'boolean',
      default: false,
      description: 'Hold at end',
    },
    exitDuration: {
      type: 'number',
      default: 6,
      min: 1,
      max: 40,
      step: 1,
      integer: true,
      description: 'Exit frames',
      hiddenFromList: false,
    },
  },
});
