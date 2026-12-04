import React, { Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { Environment, Lightformer, useGLTF } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { ThreeCanvas } from '@remotion/three';
import {
  Interactive,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useDelayRender,
  useVideoConfig,
} from 'remotion';
import * as THREE from 'three';
import {
  EASE_ANTICIPATE,
  EASE_APPLE_OUT,
  EASE_MAGNETIC_IN,
  EASE_QUINT_IN_OUT,
  EASE_SMOOTH_CROSS,
  EASE_WHIP_IN_OUT,
  SPRING_QUEST_SETTLE,
} from '../motion';
import { BEATS, SCENES } from '../timeline';
import { GooglePixel3D, MetaQuest3D } from './DeviceModels';

const ModelsReadyNotifier: React.FC<{ readonly onReady: () => void }> = ({
  onReady,
}) => {
  useGLTF(staticFile('models/google-pixel.glb'));
  useGLTF(staticFile('models/meta-quest-3.glb'));

  useEffect(() => {
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        onReady();
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [onReady]);

  return null;
};

const ContactShadowPlane: React.FC<{
  position: [number, number, number];
  scaleX?: number;
  scaleZ?: number;
  opacity?: number;
}> = ({ position, scaleX = 2.6, scaleZ = 1.4, opacity = 0.14 }) => {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const gradient = ctx.createRadialGradient(256, 256, 16, 256, 256, 250);
      gradient.addColorStop(0, 'rgba(17, 17, 20, 0.65)');
      gradient.addColorStop(0.45, 'rgba(17, 17, 20, 0.24)');
      gradient.addColorStop(1, 'rgba(17, 17, 20, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 512, 512);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  if (opacity <= 0.002) {
    return null;
  }

  return (
    <mesh
      position={position}
      rotation={[-Math.PI / 2, 0, 0]}
      scale={[scaleX, scaleZ, 1]}
    >
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial
        map={texture}
        transparent
        opacity={opacity}
        depthWrite={false}
      />
    </mesh>
  );
};

const CameraRig: React.FC<{ readonly baseFov: number }> = ({ baseFov }) => {
  const frame = useCurrentFrame();
  const { camera } = useThree();

  let camX = 0;
  let camY = 0;
  let camZ = 5.2;
  let camFov = baseFov;

  if (frame >= BEATS.S4_PAN_START && frame < SCENES.S7_SPEED_ZOOM.start) {
    const panT = interpolate(
      frame,
      [BEATS.S4_PAN_START, BEATS.S4_PAN_END],
      [0, 1],
      {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: EASE_WHIP_IN_OUT,
      },
    );
    camX = panT * 8.5;
    camY = -0.04 * Math.sin(panT * Math.PI);
    camZ = 5.2 + Math.sin(panT * Math.PI) * 0.52;
  }

  if (frame >= SCENES.S6_QUEST_ROTATE.start && frame < 227) {
    camZ = interpolate(
      frame,
      [SCENES.S6_QUEST_ROTATE.start, 227],
      [5.2, 4.65],
      {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: EASE_APPLE_OUT,
      },
    );
  } else if (frame >= 227 && frame < SCENES.S7_SPEED_ZOOM.start) {
    camZ = interpolate(frame, [227, SCENES.S7_SPEED_ZOOM.start], [4.65, 4.82], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: EASE_ANTICIPATE,
    });
  }

  if (frame >= SCENES.S7_SPEED_ZOOM.start) {
    camX = 8.5;
    camY = interpolate(frame, [SCENES.S7_SPEED_ZOOM.start, 243], [0, -0.72], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: EASE_QUINT_IN_OUT,
    });
    camZ = interpolate(frame, [SCENES.S7_SPEED_ZOOM.start, 244], [4.82, 0.14], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: EASE_MAGNETIC_IN,
    });
    camFov = interpolate(
      frame,
      [SCENES.S7_SPEED_ZOOM.start, 244],
      [baseFov, 82],
      {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: EASE_MAGNETIC_IN,
      },
    );
  }

  camera.position.set(camX, camY, camZ);
  if (camera instanceof THREE.PerspectiveCamera) {
    if (Math.abs(camera.fov - camFov) > 0.001) {
      camera.fov = camFov;
      camera.updateProjectionMatrix();
    }
  }
  camera.lookAt(camX, camY, 0);

  return null;
};

const PixelOneActor: React.FC<{ readonly scaleMultiplier: number }> = ({
  scaleMultiplier,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const idleFloat =
    Math.sin(frame * 0.11) *
    0.022 *
    interpolate(frame, [0, 14], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

  const baseY =
    frame < SCENES.S3_LANDSCAPE.start
      ? interpolate(frame, [0, 14], [-3.5, -0.22], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: EASE_APPLE_OUT,
        })
      : interpolate(
          frame,
          [SCENES.S3_LANDSCAPE.start, SCENES.S3_LANDSCAPE.end],
          [-0.22, -0.14],
          {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: EASE_QUINT_IN_OUT,
          },
        );

  const rotT = interpolate(
    frame,
    [SCENES.S2_ROTATE.start, BEATS.S2_OVER_END],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: EASE_WHIP_IN_OUT,
    },
  );

  const rotZT = interpolate(
    frame,
    [SCENES.S3_LANDSCAPE.start, SCENES.S3_LANDSCAPE.end],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: EASE_QUINT_IN_OUT,
    },
  );

  const riseZ = interpolate(frame, [0, 14], [-0.55, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_APPLE_OUT,
  });
  const pixel1Z =
    riseZ +
    Math.sin(rotT * Math.PI) * 0.16 +
    Math.sin(rotZT * Math.PI) * 0.14;

  const entryYaw = interpolate(frame, [0, 14], [0.16, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_APPLE_OUT,
  });
  const exitParallaxYaw = interpolate(
    frame,
    [BEATS.S4_PAN_START, BEATS.S4_PAN_END],
    [0, -0.14],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: EASE_WHIP_IN_OUT,
    },
  );
  const pixel1RotY = Math.PI * (1 - rotT) + entryYaw + exitParallaxYaw;

  const pixel1RotX =
    frame < SCENES.S2_ROTATE.start
      ? interpolate(frame, [0, 14], [0.18, 0.04], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: EASE_APPLE_OUT,
        })
      : interpolate(
          frame,
          [SCENES.S2_ROTATE.start, 41, BEATS.S2_OVER_END],
          [0.04, -0.04, 0],
          {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: EASE_SMOOTH_CROSS,
          },
        );

  const pixel1RotZ = (Math.PI / 2) * rotZT;
  const pixel1Scale = (1 + 0.08 * rotZT) * scaleMultiplier;

  const pixel1IsTerminal = frame >= 91;
  const pixel1TransitionAlpha =
    frame >= 88 && frame < 91
      ? interpolate(frame, [88, 91], [0, 0.85], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: EASE_SMOOTH_CROSS,
        })
      : frame >= 91 && frame <= 94
        ? interpolate(frame, [91, 94], [0.85, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: EASE_APPLE_OUT,
          })
        : 0;

  return (
    <GooglePixel3D
      position={[0, baseY + idleFloat, pixel1Z]}
      rotation={[pixel1RotX, pixel1RotY, pixel1RotZ]}
      scale={pixel1Scale}
      screenMode={pixel1IsTerminal ? 'terminal' : 'splash'}
      landscapeTexture={pixel1IsTerminal}
      localFrame={
        pixel1IsTerminal
          ? Math.floor((frame - 91) * 2.2)
          : Math.floor(Math.max(0, frame - 36) * 2.0)
      }
      fps={fps}
      screenTransitionOverlayAlpha={pixel1TransitionAlpha}
    />
  );
};

const PixelTwoActor: React.FC<{
  readonly startFrame: number;
  readonly scaleMultiplier: number;
}> = ({ startFrame, scaleMultiplier }) => {
  const localFrame = useCurrentFrame();
  const globalFrame = localFrame + startFrame;
  const { fps } = useVideoConfig();

  const idleFloat =
    Math.sin(globalFrame * 0.11) *
    0.018 *
    interpolate(globalFrame, [SCENES.S5_FLIP_MORPH.start, 173], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

  const entryYaw = interpolate(
    globalFrame,
    [BEATS.S4_PAN_START, BEATS.S4_PAN_END],
    [0.14, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: EASE_WHIP_IN_OUT,
    },
  );

  const pixel2RotX =
    globalFrame < 173
      ? interpolate(globalFrame, [SCENES.S5_FLIP_MORPH.start, 173], [0, -0.22], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: EASE_ANTICIPATE,
        })
      : interpolate(
          globalFrame,
          [173, BEATS.S5_MORPH_SWAP],
          [-0.22, Math.PI * 0.5],
          {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: EASE_MAGNETIC_IN,
          },
        );

  const pixel2Scale =
    interpolate(globalFrame, [173, BEATS.S5_MORPH_SWAP], [1.08, 0.78], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: EASE_MAGNETIC_IN,
    }) * scaleMultiplier;

  const pixel2Clay = interpolate(globalFrame, [171, 177], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_SMOOTH_CROSS,
  });

  return (
    <GooglePixel3D
      position={[8.5, -0.14 + idleFloat, 0]}
      rotation={[pixel2RotX, entryYaw, Math.PI / 2]}
      scale={pixel2Scale}
      opacity={1}
      clayBlend={pixel2Clay}
      screenMode="vscode"
      landscapeTexture
      localFrame={Math.floor(Math.max(0, globalFrame - 124) * 2.0)}
      fps={fps}
    />
  );
};

const QuestActor: React.FC<{
  readonly startFrame: number;
  readonly scaleMultiplier: number;
}> = ({ startFrame, scaleMultiplier }) => {
  const localFrame = useCurrentFrame();
  const globalFrame = localFrame + startFrame;
  const { fps } = useVideoConfig();

  const turnT = interpolate(
    globalFrame,
    [SCENES.S6_QUEST_ROTATE.start, BEATS.S6_DEVELOP_END],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: EASE_QUINT_IN_OUT,
    },
  );

  const questRotX =
    globalFrame < BEATS.S5_MORPH_END
      ? interpolate(
          globalFrame,
          [BEATS.S5_MORPH_SWAP, BEATS.S5_MORPH_END],
          [-Math.PI * 0.5, 0.04],
          {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: EASE_APPLE_OUT,
          },
        )
      : interpolate(turnT, [0, 1], [0.04, -0.22]);

  const questRotY = Math.PI * turnT;

  const settleSpring = spring({
    frame: Math.max(0, globalFrame - BEATS.S5_MORPH_SWAP),
    fps,
    config: SPRING_QUEST_SETTLE,
  });
  const questScale =
    interpolate(settleSpring, [0, 1], [0.78, 1.0]) * scaleMultiplier;

  const questClay = interpolate(globalFrame, [179, 185], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_APPLE_OUT,
  });

  const idleFloat =
    Math.sin(globalFrame * 0.1) *
    0.016 *
    interpolate(globalFrame, [192, 198], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }) *
    interpolate(globalFrame, [226, 230], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

  const questY = -0.18 + Math.sin(turnT * Math.PI) * 0.08 + idleFloat;

  const questOpacity = interpolate(globalFrame, [242, 247], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_APPLE_OUT,
  });

  return (
    <MetaQuest3D
      position={[8.5, questY, 0]}
      rotation={[questRotX, questRotY, 0]}
      scale={questScale}
      opacity={questOpacity}
      clayBlend={questClay}
    />
  );
};

const StudioShadowsActor: React.FC<{
  readonly shadowOpacity: number;
  readonly visible: boolean;
}> = ({ shadowOpacity, visible }) => {
  const frame = useCurrentFrame();

  if (!visible) {
    return null;
  }

  const shadow1Opacity =
    interpolate(frame, [3, 14], [0, shadowOpacity], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: EASE_APPLE_OUT,
    }) *
    interpolate(frame, [BEATS.S4_PAN_START, BEATS.S4_PAN_END], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: EASE_SMOOTH_CROSS,
    });

  const shadow1Width = interpolate(
    frame,
    [SCENES.S3_LANDSCAPE.start, SCENES.S3_LANDSCAPE.end],
    [1.7, 2.8],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: EASE_QUINT_IN_OUT,
    },
  );

  const shadow2Opacity =
    interpolate(frame, [BEATS.S4_PAN_START, BEATS.S4_PAN_END], [0, shadowOpacity], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: EASE_SMOOTH_CROSS,
    }) *
    interpolate(frame, [171, BEATS.S5_MORPH_SWAP], [1, 0.35], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: EASE_SMOOTH_CROSS,
    }) *
    interpolate(
      frame,
      [BEATS.S5_MORPH_SWAP, BEATS.S5_MORPH_END],
      [0.35, 1],
      {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: EASE_APPLE_OUT,
      },
    ) *
    interpolate(frame, [230, 240], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: EASE_SMOOTH_CROSS,
    });

  return (
    <>
      <ContactShadowPlane
        position={[0, -1.52, 0]}
        scaleX={shadow1Width}
        scaleZ={1.3}
        opacity={shadow1Opacity}
      />

      <ContactShadowPlane
        position={[8.5, -1.35, 0]}
        scaleX={3.1}
        scaleZ={1.6}
        opacity={shadow2Opacity}
      />
    </>
  );
};

export type StudioStage3DProps = {
  readonly pixelScale?: number;
  readonly questScale?: number;
  readonly keyLightIntensity?: number;
  readonly shadowOpacity?: number;
  readonly cameraFov?: number;
  readonly showShadows?: boolean;
};

const StudioStage3DInner: React.FC<StudioStage3DProps> = ({
  pixelScale = 1,
  questScale = 1,
  keyLightIntensity = 1.32,
  shadowOpacity = 0.13,
  cameraFov = 34,
  showShadows = true,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const { delayRender, continueRender } = useDelayRender();
  const [readyHandle] = useState(() =>
    delayRender('Waiting for 3D GLTF models'),
  );
  const handleModelsReady = useCallback(() => {
    continueRender(readyHandle);
  }, [continueRender, readyHandle]);

  const stageOpacity = interpolate(frame, [242, 248], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_APPLE_OUT,
  });

  return (
    <div style={{ position: 'absolute', inset: 0, opacity: stageOpacity }}>
      <ThreeCanvas
        width={width}
        height={height}
        camera={{ fov: cameraFov, position: [0, 0, 5.2], near: 0.02, far: 100 }}
        gl={{ alpha: true, antialias: true, preserveDrawingBuffer: true }}
        style={{ backgroundColor: 'transparent' }}
      >
        <CameraRig baseFov={cameraFov} />
        <ambientLight intensity={0.62} color="#ffffff" />
        <directionalLight position={[4, 6, 5]} intensity={keyLightIntensity} color="#ffffff" />
        <directionalLight position={[-5, 2, 4]} intensity={0.65} color="#f6f8ff" />
        <directionalLight position={[0, 4, -5]} intensity={0.85} color="#ffffff" />

        <Environment resolution={256}>
          <Lightformer
            form="rect"
            intensity={1.35}
            color="#ffffff"
            position={[0, 5.5, 2.5]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[10, 5, 1]}
          />
          <Lightformer
            form="rect"
            intensity={0.9}
            color="#f4f6fb"
            position={[-6, 1.5, 3]}
            rotation={[0, Math.PI / 2.4, 0]}
            scale={[6, 4, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.15}
            color="#ffffff"
            position={[6, 2, 3]}
            rotation={[0, -Math.PI / 2.4, 0]}
            scale={[6, 4, 1]}
          />
          <Lightformer
            form="rect"
            intensity={0.65}
            color="#f8f9fc"
            position={[0, -3.5, 1]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={[10, 6, 1]}
          />
        </Environment>

        <Suspense fallback={null}>
          <ModelsReadyNotifier onReady={handleModelsReady} />
          <Sequence
            layout="none"
            name="Pixel 1 · LINUX → Terminal"
            from={0}
            durationInFrames={142}
          >
            <PixelOneActor scaleMultiplier={pixelScale} />
          </Sequence>

          <Sequence
            layout="none"
            name="Pixel 2 · VS Code → Clay Flip"
            from={124}
            durationInFrames={54}
          >
            <PixelTwoActor startFrame={124} scaleMultiplier={pixelScale} />
          </Sequence>

          <Sequence
            layout="none"
            name="Meta Quest 3 · Clay Reveal → Lenses"
            from={178}
            durationInFrames={70}
          >
            <QuestActor startFrame={178} scaleMultiplier={questScale} />
          </Sequence>
        </Suspense>

        <Sequence
          layout="none"
          name="Studio Contact Shadows"
          from={0}
          durationInFrames={248}
        >
          <StudioShadowsActor shadowOpacity={shadowOpacity} visible={showShadows} />
        </Sequence>
      </ThreeCanvas>
    </div>
  );
};

export const StudioStage3D = Interactive.create({
  Component: StudioStage3DInner,
  layout: 'absolute-fill',
  schema: {
    pixelScale: {
      type: 'number',
      default: 1,
      min: 0.5,
      max: 2,
      step: 0.05,
      description: 'Pixel scale',
      hiddenFromList: false,
    },
    questScale: {
      type: 'number',
      default: 1,
      min: 0.5,
      max: 2,
      step: 0.05,
      description: 'Quest 3 scale',
      hiddenFromList: false,
    },
    keyLightIntensity: {
      type: 'number',
      default: 1.32,
      min: 0.2,
      max: 3,
      step: 0.05,
      description: 'Key light',
      hiddenFromList: false,
    },
    shadowOpacity: {
      type: 'number',
      default: 0.13,
      min: 0,
      max: 0.5,
      step: 0.01,
      description: 'Shadow opacity',
      hiddenFromList: false,
    },
    cameraFov: {
      type: 'number',
      default: 34,
      min: 20,
      max: 60,
      step: 1,
      description: 'Camera FOV',
      hiddenFromList: false,
    },
    showShadows: {
      type: 'boolean',
      default: true,
      description: 'Show shadows',
    },
  },
});
