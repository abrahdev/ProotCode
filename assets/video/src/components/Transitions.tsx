import React from 'react';
import {
  AbsoluteFill,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  EASE_APPLE_OUT,
  EASE_MAGNETIC_IN,
  EASE_SMOOTH_CROSS,
  EASE_WHIP_IN_OUT,
} from '../motion';
import { FONT_DISPLAY, INK, WHITE } from '../ui/theme';

export type AmpersandSweepProps = {
  readonly children?: React.ReactNode;
  readonly style?: React.CSSProperties;
  readonly travelX?: number;
  readonly topPercent?: number;
};

const AmpersandSweepInner: React.FC<AmpersandSweepProps> = ({
  children,
  style,
  travelX = 1160,
  topPercent = 52,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const panProgress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_WHIP_IN_OUT,
  });

  const translateX = interpolate(
    panProgress,
    [0, 1],
    [travelX * 1.12, -travelX * 1.12],
  );
  const fadeOpacity = interpolate(
    panProgress,
    [0, 0.14, 0.86, 1],
    [0, 1, 1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: EASE_SMOOTH_CROSS,
    },
  );
  const kineticScale = interpolate(
    panProgress,
    [0, 0.5, 1],
    [0.9, 1.08, 0.9],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    },
  );
  const baseOpacity = typeof style?.opacity === 'number' ? style.opacity : 1;

  return (
    <div
      style={{
        position: 'absolute',
        top: `${topPercent}%`,
        left: '50%',
        fontFamily: FONT_DISPLAY,
        fontSize: 132,
        fontWeight: 800,
        letterSpacing: '-0.05em',
        lineHeight: 1,
        color: INK,
        userSelect: 'none',
        pointerEvents: 'none',
        zIndex: 20,
        ...style,
        transform: `translate3d(${translateX}px, -50%, 0) scale(${kineticScale})`,
        opacity: baseOpacity * fadeOpacity,
      }}
    >
      {children}
    </div>
  );
};

export const AmpersandSweep = Interactive.create({
  Component: AmpersandSweepInner,
  layout: 'none',
  schema: {
    ...Interactive.textSchema,
    ...Interactive.childrenSchema,
    travelX: {
      type: 'number',
      default: 1160,
      min: 200,
      max: 2400,
      step: 20,
      description: 'Sweep travel (px)',
      hiddenFromList: false,
    },
    topPercent: {
      type: 'number',
      default: 52,
      min: 10,
      max: 90,
      step: 1,
      description: 'Vertical position (%)',
      hiddenFromList: false,
    },
  },
});

export type LensBloomTransitionProps = {
  readonly vignetteOpacity?: number;
  readonly bloomColor?: string;
};

const LensBloomTransitionInner: React.FC<LensBloomTransitionProps> = ({
  vignetteOpacity = 0.28,
  bloomColor = WHITE,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const vignettePeak = Math.max(1, Math.round(durationInFrames * 0.25));
  const vignetteEnd = Math.max(vignettePeak + 1, Math.round(durationInFrames * 0.6));
  const bloomStart = Math.max(1, Math.round(durationInFrames * 0.25));
  const bloomPeak = Math.max(bloomStart + 2, Math.round(durationInFrames * 0.55));
  const bloomFadeStart = Math.max(bloomPeak + 1, Math.round(durationInFrames * 0.64));

  const opticalVignetteOpacity =
    frame <= vignetteEnd
      ? interpolate(
          frame,
          [0, vignettePeak, vignetteEnd],
          [0, vignetteOpacity, 0],
          {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: EASE_SMOOTH_CROSS,
          },
        )
      : 0;

  const bloomRise =
    frame >= bloomStart
      ? interpolate(frame, [bloomStart, bloomPeak], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: EASE_MAGNETIC_IN,
        })
      : 0;

  const bloomFade =
    frame >= bloomFadeStart
      ? interpolate(frame, [bloomFadeStart, durationInFrames], [1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: EASE_APPLE_OUT,
        })
      : 1;

  const lensBloomOpacity = bloomRise * bloomFade;

  return (
    <>
      {opticalVignetteOpacity > 0.001 && (
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            opacity: opticalVignetteOpacity,
            background:
              'radial-gradient(circle at 50% 50%, rgba(17,17,20,0) 36%, rgba(17,17,20,0.55) 86%, rgba(17,17,20,0.85) 100%)',
          }}
        />
      )}

      {lensBloomOpacity > 0.001 && (
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            opacity: lensBloomOpacity,
            backgroundColor: bloomColor,
          }}
        />
      )}
    </>
  );
};

export const LensBloomTransition = Interactive.create({
  Component: LensBloomTransitionInner,
  layout: 'absolute-fill',
  schema: {
    vignetteOpacity: {
      type: 'number',
      default: 0.28,
      min: 0,
      max: 1,
      step: 0.02,
      description: 'Lens vignette opacity',
      hiddenFromList: false,
    },
    bloomColor: {
      type: 'color',
      default: WHITE,
      description: 'Bloom color',
    },
  },
});
