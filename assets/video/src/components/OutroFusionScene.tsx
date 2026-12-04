import React from 'react';
import {
  AbsoluteFill,
  Interactive,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  EASE_APPLE_OUT,
  EASE_MAGNETIC_IN,
  EASE_SMOOTH_CROSS,
  SPRING_LOGO_POP,
} from '../motion';
import { SCENES } from '../timeline';
import { ProotCodeLogo } from '../ui/ProotCodeLogo';
import {
  DashboardWindow,
  TerminalWindow,
  VSCodeWindow,
} from '../ui/SpatialWindows';
import { SIGNAL_RED } from '../ui/theme';
import {
  getSpatialAngleBreath,
  getSpatialFloatY,
  SPATIAL_BASE_Y,
  SpatialFloorRings,
} from './SpatialVRScene';

const OutroFloorFadeClipInner: React.FC<{ readonly style?: React.CSSProperties }> = ({
  style,
}) => {
  const frame = useCurrentFrame();

  const collapseT = interpolate(frame, [0, 13], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_MAGNETIC_IN,
  });

  const gridOpacity = interpolate(frame, [0, 13], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_SMOOTH_CROSS,
  });

  const gridScale = interpolate(collapseT, [0, 1], [1, 0.72]);
  const baseOpacity = typeof style?.opacity === 'number' ? style.opacity : 1;

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', ...style }}>
      <SpatialFloorRings opacity={baseOpacity * gridOpacity} scale={gridScale} />
    </div>
  );
};

export const OutroFloorFadeClip = Interactive.create({
  Component: OutroFloorFadeClipInner,
  layout: 'none',
  schema: {},
});

const OutroConvergeClipInner: React.FC<{ readonly style?: React.CSSProperties }> = ({
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const collapseT = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_MAGNETIC_IN,
  });

  const sideOpacity = interpolate(frame, [8, 12], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_SMOOTH_CROSS,
  });

  const centerOpacity = interpolate(frame, [9, 13], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_SMOOTH_CROSS,
  });

  if (centerOpacity <= 0.001) {
    return null;
  }

  const start = SCENES.S9_OUTRO_FUSION.start;
  const vrLocalFrame = Math.floor(Math.max(0, start + frame - 245) * 2.2);
  const targetY = SPATIAL_BASE_Y * 0.5;

  const leftX = interpolate(collapseT, [0, 1], [-575, 0]);
  const leftY = interpolate(
    collapseT,
    [0, 1],
    [SPATIAL_BASE_Y + getSpatialFloatY(start, 1.2, 9), targetY],
  );
  const leftRotY = interpolate(
    collapseT,
    [0, 1],
    [22 + getSpatialAngleBreath(start, 1.2), 0],
  );
  const leftScale = interpolate(collapseT, [0, 1], [1, 0.08]);

  const rightX = interpolate(collapseT, [0, 1], [575, 0]);
  const rightY = interpolate(
    collapseT,
    [0, 1],
    [SPATIAL_BASE_Y + getSpatialFloatY(start, 2.5, 9), targetY],
  );
  const rightRotY = interpolate(
    collapseT,
    [0, 1],
    [-22 + getSpatialAngleBreath(start, 2.5), 0],
  );
  const rightScale = interpolate(collapseT, [0, 1], [1, 0.08]);

  const centerZ = interpolate(collapseT, [0, 1], [40, 0]);
  const centerY = interpolate(
    collapseT,
    [0, 1],
    [SPATIAL_BASE_Y + getSpatialFloatY(start, 0, 7), targetY],
  );
  const centerRotY = interpolate(
    collapseT,
    [0, 1],
    [getSpatialAngleBreath(start, 0) * 0.45, 0],
  );
  const centerScale = interpolate(collapseT, [0, 1], [1, 0.08]);

  const baseOpacity = typeof style?.opacity === 'number' ? style.opacity : 1;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        perspective: 1400,
        transformStyle: 'preserve-3d',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        ...style,
        opacity: baseOpacity,
      }}
    >
      <div
        style={{
          position: 'absolute',
          transformStyle: 'preserve-3d',
          opacity: sideOpacity,
          transform: `translate3d(${leftX}px, ${leftY}px, 0px) rotateY(${leftRotY}deg) scale(${leftScale})`,
        }}
      >
        <DashboardWindow width={490} frame={vrLocalFrame} fps={fps} />
      </div>

      <div
        style={{
          position: 'absolute',
          transformStyle: 'preserve-3d',
          opacity: sideOpacity,
          transform: `translate3d(${rightX}px, ${rightY}px, 0px) rotateY(${rightRotY}deg) scale(${rightScale})`,
        }}
      >
        <TerminalWindow width={510} frame={vrLocalFrame + 40} fps={fps} />
      </div>

      <div
        style={{
          position: 'absolute',
          transformStyle: 'preserve-3d',
          opacity: centerOpacity,
          transform: `translate3d(0px, ${centerY}px, ${centerZ}px) rotateY(${centerRotY}deg) scale(${centerScale})`,
        }}
      >
        <VSCodeWindow width={600} frame={vrLocalFrame + 40} fps={fps} />
      </div>
    </div>
  );
};

export const OutroConvergeClip = Interactive.create({
  Component: OutroConvergeClipInner,
  layout: 'none',
  schema: {},
});

export type OutroHaloClipProps = {
  readonly style?: React.CSSProperties;
  readonly haloColor?: string;
  readonly haloSize?: number;
};

const OutroHaloClipInner: React.FC<OutroHaloClipProps> = ({
  style,
  haloColor = SIGNAL_RED,
  haloSize = 540,
}) => {
  const frame = useCurrentFrame();

  const haloOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_APPLE_OUT,
  });

  const haloScale = interpolate(frame, [0, 14], [0.72, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_APPLE_OUT,
  });

  const baseOpacity = typeof style?.opacity === 'number' ? style.opacity : 1;

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 48,
        pointerEvents: 'none',
        ...style,
        opacity: baseOpacity * haloOpacity,
      }}
    >
      <div
        style={{
          width: haloSize,
          height: haloSize,
          borderRadius: '50%',
          transform: `scale(${haloScale})`,
          background: `radial-gradient(circle, ${haloColor}1A 0%, ${haloColor}08 44%, rgba(255, 255, 255, 0) 72%)`,
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};

export const OutroHaloClip = Interactive.create({
  Component: OutroHaloClipInner,
  layout: 'none',
  schema: {
    haloColor: {
      type: 'color',
      default: SIGNAL_RED,
      description: 'Glow color',
    },
    haloSize: {
      type: 'number',
      default: 540,
      min: 200,
      max: 1000,
      step: 20,
      description: 'Glow size (px)',
      hiddenFromList: false,
    },
  },
});

export type OutroLogoClipProps = {
  readonly style?: React.CSSProperties;
  readonly logoSize?: number;
  readonly roundedRadius?: number;
  readonly splitDuration?: number;
};

const OutroLogoClipInner: React.FC<OutroLogoClipProps> = ({
  style,
  logoSize = 230,
  roundedRadius = 230,
  splitDuration = 11,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoPop = spring({
    frame,
    fps,
    config: SPRING_LOGO_POP,
  });

  const logoOpacity = interpolate(frame, [0, 5], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_APPLE_OUT,
  });

  const logoScale = interpolate(logoPop, [0, 1], [0.56, 1]);

  const splitProgress = interpolate(frame, [2, 2 + splitDuration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_APPLE_OUT,
  });

  const baseOpacity = typeof style?.opacity === 'number' ? style.opacity : 1;

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 48,
        pointerEvents: 'none',
        ...style,
        opacity: baseOpacity * logoOpacity,
      }}
    >
      <div
        style={{
          transform: `scale(${logoScale})`,
          filter: 'drop-shadow(0 28px 54px rgba(245, 45, 73, 0.22))',
        }}
      >
        <ProotCodeLogo
          size={logoSize}
          roundedRadius={roundedRadius}
          splitProgress={splitProgress}
        />
      </div>
    </AbsoluteFill>
  );
};

export const OutroLogoClip = Interactive.create({
  Component: OutroLogoClipInner,
  layout: 'none',
  schema: {
    logoSize: {
      type: 'number',
      default: 230,
      min: 80,
      max: 480,
      step: 5,
      description: 'Logo size (px)',
      hiddenFromList: false,
    },
    roundedRadius: {
      type: 'number',
      default: 230,
      min: 0,
      max: 512,
      step: 10,
      description: 'Corner radius',
      hiddenFromList: false,
    },
    splitDuration: {
      type: 'number',
      default: 11,
      min: 3,
      max: 60,
      step: 1,
      integer: true,
      description: 'Slash split frames',
      hiddenFromList: false,
    },
  },
});

const OutroFusionSceneInner: React.FC = () => {
  return (
    <>
      <OutroFloorFadeClip
        name="Floor Grid Fade"
        from={0}
        durationInFrames={13}
      />
      <OutroConvergeClip
        name="Converging VR Windows"
        from={0}
        durationInFrames={14}
      />
      <OutroHaloClip
        name="Brand Red Glow Halo"
        from={11}
        durationInFrames={25}
        haloColor={SIGNAL_RED}
        haloSize={540}
      />
      <OutroLogoClip
        name="ProotCode Logo"
        from={11}
        durationInFrames={25}
        logoSize={230}
        roundedRadius={230}
        splitDuration={11}
      />
    </>
  );
};

export const OutroFusionScene = Interactive.create({
  Component: OutroFusionSceneInner,
  layout: 'absolute-fill',
  schema: {},
});
