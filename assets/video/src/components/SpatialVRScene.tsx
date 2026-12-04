import React from 'react';
import {
  AbsoluteFill,
  Interactive,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { EASE_APPLE_OUT, SPRING_SPATIAL_WINDOW } from '../motion';
import {
  DashboardWindow,
  TerminalWindow,
  VSCodeWindow,
} from '../ui/SpatialWindows';

export const SPATIAL_BASE_Y = 48;

export const getSpatialFloatY = (
  frame: number,
  phase: number,
  amplitude = 9,
): number => {
  return Math.sin((frame - 246) * 0.085 + phase) * amplitude;
};

export const getSpatialAngleBreath = (frame: number, phase: number): number => {
  return Math.sin((frame - 246) * 0.085 + phase) * 1.1;
};

export const SpatialFloorRings: React.FC<{ opacity: number; scale?: number }> = ({
  opacity,
  scale = 1,
}) => {
  if (opacity <= 0.001) {
    return null;
  }

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        opacity,
        overflow: 'hidden',
        perspective: 1100,
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '58%',
          width: 2400,
          height: 2400,
          transform: `translate3d(-50%, -40%, -180px) rotateX(76deg) scale(${scale})`,
          transformOrigin: '50% 50%',
          WebkitMaskImage:
            'radial-gradient(circle at 50% 50%, rgba(0,0,0,0.95) 18%, rgba(0,0,0,0.45) 52%, rgba(0,0,0,0) 74%)',
          maskImage:
            'radial-gradient(circle at 50% 50%, rgba(0,0,0,0.95) 18%, rgba(0,0,0,0.45) 52%, rgba(0,0,0,0) 74%)',
        }}
      >
        <svg
          width={2400}
          height={2400}
          viewBox="0 0 2400 2400"
          style={{ display: 'block' }}
        >
          {[220, 400, 580, 760, 940, 1120].map((r) => (
            <circle
              key={r}
              cx={1200}
              cy={1200}
              r={r}
              fill="none"
              stroke="rgba(17, 17, 20, 0.055)"
              strokeWidth={2}
            />
          ))}
          {[0, 30, 60, 90, 120, 150].map((deg) => (
            <line
              key={deg}
              x1={1200 - Math.cos((deg * Math.PI) / 180) * 1160}
              y1={1200 - Math.sin((deg * Math.PI) / 180) * 1160}
              x2={1200 + Math.cos((deg * Math.PI) / 180) * 1160}
              y2={1200 + Math.sin((deg * Math.PI) / 180) * 1160}
              stroke="rgba(17, 17, 20, 0.04)"
              strokeWidth={1.5}
            />
          ))}
        </svg>
      </div>
    </AbsoluteFill>
  );
};

export type SpatialFloorClipProps = {
  readonly style?: React.CSSProperties;
  readonly opacity?: number;
  readonly ringScale?: number;
};

const SpatialFloorClipInner: React.FC<SpatialFloorClipProps> = ({
  style,
  opacity = 1,
  ringScale = 1,
}) => {
  const frame = useCurrentFrame();

  const enterOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_APPLE_OUT,
  });

  const enterScale = interpolate(frame, [0, 14], [0.9, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_APPLE_OUT,
  });

  const baseOpacity = typeof style?.opacity === 'number' ? style.opacity : 1;

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', ...style }}>
      <SpatialFloorRings
        opacity={baseOpacity * opacity * enterOpacity}
        scale={ringScale * enterScale}
      />
    </div>
  );
};

export const SpatialFloorClip = Interactive.create({
  Component: SpatialFloorClipInner,
  layout: 'none',
  schema: {
    opacity: {
      type: 'number',
      default: 1,
      min: 0,
      max: 1,
      step: 0.05,
      description: 'Grid opacity',
      hiddenFromList: false,
    },
    ringScale: {
      type: 'number',
      default: 1,
      min: 0.5,
      max: 2,
      step: 0.05,
      description: 'Grid scale',
      hiddenFromList: false,
    },
  },
});

export type SpatialSideWindowProps = {
  readonly style?: React.CSSProperties;
  readonly windowWidth?: number;
  readonly offsetX?: number;
  readonly rotateY?: number;
  readonly floatAmplitude?: number;
};

const SpatialDashboardClipInner: React.FC<SpatialSideWindowProps> = ({
  style,
  windowWidth = 490,
  offsetX = -575,
  rotateY = 22,
  floatAmplitude = 9,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: SPRING_SPATIAL_WINDOW,
  });

  const fade = interpolate(frame, [0, 7], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_APPLE_OUT,
  });

  const scale = interpolate(enter, [0, 1], [0.8, 1]);
  const x = interpolate(enter, [0, 1], [offsetX * 0.765, offsetX]);
  const z = interpolate(enter, [0, 1], [-220, 0]);
  const y = SPATIAL_BASE_Y + getSpatialFloatY(frame + 245, 1.2, floatAmplitude);
  const ry = rotateY + getSpatialAngleBreath(frame + 245, 1.2);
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
        opacity: baseOpacity * fade,
      }}
    >
      <div
        style={{
          position: 'absolute',
          transformStyle: 'preserve-3d',
          transform: `translate3d(${x}px, ${y}px, ${z}px) rotateY(${ry}deg) scale(${scale})`,
        }}
      >
        <DashboardWindow width={windowWidth} frame={Math.floor(frame * 2.2)} fps={fps} />
      </div>
    </div>
  );
};

export const SpatialDashboardClip = Interactive.create({
  Component: SpatialDashboardClipInner,
  layout: 'none',
  schema: {
    windowWidth: {
      type: 'number',
      default: 490,
      min: 300,
      max: 800,
      step: 10,
      description: 'Window width (px)',
      hiddenFromList: false,
    },
    offsetX: {
      type: 'number',
      default: -575,
      min: -900,
      max: 900,
      step: 5,
      description: 'Horizontal X (px)',
      hiddenFromList: false,
    },
    rotateY: {
      type: 'number',
      default: 22,
      min: -60,
      max: 60,
      step: 1,
      description: 'Y rotation (deg)',
      hiddenFromList: false,
    },
    floatAmplitude: {
      type: 'number',
      default: 9,
      min: 0,
      max: 30,
      step: 1,
      description: 'Float amplitude',
      hiddenFromList: false,
    },
  },
});

const SpatialTerminalClipInner: React.FC<SpatialSideWindowProps> = ({
  style,
  windowWidth = 510,
  offsetX = 575,
  rotateY = -22,
  floatAmplitude = 9,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: SPRING_SPATIAL_WINDOW,
  });

  const fade = interpolate(frame, [0, 7], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_APPLE_OUT,
  });

  const scale = interpolate(enter, [0, 1], [0.8, 1]);
  const x = interpolate(enter, [0, 1], [offsetX * 0.765, offsetX]);
  const z = interpolate(enter, [0, 1], [-220, 0]);
  const y = SPATIAL_BASE_Y + getSpatialFloatY(frame + 246, 2.5, floatAmplitude);
  const ry = rotateY + getSpatialAngleBreath(frame + 246, 2.5);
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
        opacity: baseOpacity * fade,
      }}
    >
      <div
        style={{
          position: 'absolute',
          transformStyle: 'preserve-3d',
          transform: `translate3d(${x}px, ${y}px, ${z}px) rotateY(${ry}deg) scale(${scale})`,
        }}
      >
        <TerminalWindow
          width={windowWidth}
          frame={Math.floor(frame * 2.2) + 40}
          fps={fps}
        />
      </div>
    </div>
  );
};

export const SpatialTerminalClip = Interactive.create({
  Component: SpatialTerminalClipInner,
  layout: 'none',
  schema: {
    windowWidth: {
      type: 'number',
      default: 510,
      min: 300,
      max: 800,
      step: 10,
      description: 'Window width (px)',
      hiddenFromList: false,
    },
    offsetX: {
      type: 'number',
      default: 575,
      min: -900,
      max: 900,
      step: 5,
      description: 'Horizontal X (px)',
      hiddenFromList: false,
    },
    rotateY: {
      type: 'number',
      default: -22,
      min: -60,
      max: 60,
      step: 1,
      description: 'Y rotation (deg)',
      hiddenFromList: false,
    },
    floatAmplitude: {
      type: 'number',
      default: 9,
      min: 0,
      max: 30,
      step: 1,
      description: 'Float amplitude',
      hiddenFromList: false,
    },
  },
});

export type SpatialCenterWindowProps = {
  readonly style?: React.CSSProperties;
  readonly windowWidth?: number;
  readonly depthZ?: number;
  readonly floatAmplitude?: number;
};

const SpatialVSCodeClipInner: React.FC<SpatialCenterWindowProps> = ({
  style,
  windowWidth = 600,
  depthZ = 40,
  floatAmplitude = 7,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: SPRING_SPATIAL_WINDOW,
  });

  const fade = interpolate(frame, [0, 7], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_APPLE_OUT,
  });

  const scale = interpolate(enter, [0, 1], [0.82, 1]);
  const z = interpolate(enter, [0, 1], [-260, depthZ]);
  const y = SPATIAL_BASE_Y + getSpatialFloatY(frame + 243, 0, floatAmplitude);
  const ry = getSpatialAngleBreath(frame + 243, 0) * 0.45;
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
        opacity: baseOpacity * fade,
      }}
    >
      <div
        style={{
          position: 'absolute',
          transformStyle: 'preserve-3d',
          transform: `translate3d(0px, ${y}px, ${z}px) rotateY(${ry}deg) scale(${scale})`,
        }}
      >
        <VSCodeWindow
          width={windowWidth}
          frame={Math.floor(frame * 2.2) + 40}
          fps={fps}
        />
      </div>
    </div>
  );
};

export const SpatialVSCodeClip = Interactive.create({
  Component: SpatialVSCodeClipInner,
  layout: 'none',
  schema: {
    windowWidth: {
      type: 'number',
      default: 600,
      min: 320,
      max: 900,
      step: 10,
      description: 'Window width (px)',
      hiddenFromList: false,
    },
    depthZ: {
      type: 'number',
      default: 40,
      min: -200,
      max: 200,
      step: 5,
      description: 'Depth Z (px)',
      hiddenFromList: false,
    },
    floatAmplitude: {
      type: 'number',
      default: 7,
      min: 0,
      max: 30,
      step: 1,
      description: 'Float amplitude',
      hiddenFromList: false,
    },
  },
});

const SpatialVRSceneInner: React.FC = () => {
  return (
    <>
      <SpatialFloorClip
        name="Spatial Floor Grid"
        from={1}
        durationInFrames={51}
        opacity={1}
        ringScale={1}
      />
      <SpatialDashboardClip
        name="Left · Dashboard Window"
        from={3}
        durationInFrames={49}
        windowWidth={490}
        offsetX={-575}
        rotateY={22}
        floatAmplitude={9}
      />
      <SpatialTerminalClip
        name="Right · Terminal Window"
        from={4}
        durationInFrames={48}
        windowWidth={510}
        offsetX={575}
        rotateY={-22}
        floatAmplitude={9}
      />
      <SpatialVSCodeClip
        name="Center · VS Code Window"
        from={1}
        durationInFrames={51}
        windowWidth={600}
        depthZ={40}
        floatAmplitude={7}
      />
    </>
  );
};

export const SpatialVRScene = Interactive.create({
  Component: SpatialVRSceneInner,
  layout: 'absolute-fill',
  schema: {},
});
