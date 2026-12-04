import React from 'react';
import { Interactive, Track, interpolate, useCurrentFrame } from 'remotion';
import { HeadlineClip } from './components/HeadlineClip';
import { OutroFusionScene } from './components/OutroFusionScene';
import { SpatialVRScene } from './components/SpatialVRScene';
import { StudioStage3D } from './components/StudioStage3D';
import { AmpersandSweep, LensBloomTransition } from './components/Transitions';

export const ProotCodePromo: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <Track name="Background">
        <Interactive.Div
          name="Pure White Studio Backdrop"
          from={0}
          durationInFrames={330}
          style={{
            backgroundColor: '#FFFFFF',
            width: 1920,
            height: 1080,
          }}
        />
      </Track>

      <Track name="3D Stage (Scenes 1-7)">
        <StudioStage3D
          name="01-07 · 3D Devices (Pixel → Quest 3)"
          from={0}
          durationInFrames={248}
          pixelScale={1}
          questScale={1}
          keyLightIntensity={1.32}
          shadowOpacity={0.13}
          cameraFov={34}
          showShadows
          style={{
            scale: interpolate(frame, [239, 244], [1, 3.26], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              output: 'perceptual-scale',
              outputType: 'scale'
            })
          }}
        />
      </Track>

      <Track name="Spatial VR & Outro (Scenes 8-9)">
        <SpatialVRScene
          name="08 · Spatial VR Workspace"
          from={241}
          durationInFrames={52}
        />
        <OutroFusionScene
          name="09 · Outro Logo Fusion"
          from={293}
          durationInFrames={36}
        />
      </Track>

      <Track name="Transitions">
        <AmpersandSweep
          name="04 · Ampersand (&) Pan"
          from={126}
          durationInFrames={12}
          travelX={1160}
          topPercent={52}
          style={{
            color: '#111114',
            fontSize: 132,
            fontWeight: 800,
          }}
        >
          &amp;
        </AmpersandSweep>
        <LensBloomTransition
          name="07 · VR Lens Bloom"
          from={238}
          durationInFrames={10}
          vignetteOpacity={0.28}
          bloomColor="#FFFFFF"
        />
      </Track>

      <Track name="Headlines">
        <HeadlineClip
          name="01 · LINUX"
          from={2}
          durationInFrames={32}
          top={78}
          holdEnd={false}
          exitDuration={5}
          style={{
            color: '#111114',
            fontSize: 82,
            fontWeight: 800,
          }}
        >
          LINUX
        </HeadlineClip>
        <HeadlineClip
          name="02a · over"
          from={34}
          durationInFrames={14}
          top={78}
          holdEnd={false}
          exitDuration={5}
          style={{
            color: '#3F3F46',
            fontSize: 74,
            fontWeight: 600,
          }}
        >
          over
        </HeadlineClip>
        <HeadlineClip
          name="02b · ANDROID"
          from={48}
          durationInFrames={30}
          top={78}
          holdEnd={false}
          exitDuration={5}
          style={{
            color: '#111114',
            fontSize: 82,
            fontWeight: 800,
          }}
        >
          ANDROID
        </HeadlineClip>
        <HeadlineClip
          name="03 · launch"
          from={78}
          durationInFrames={16}
          top={78}
          holdEnd={false}
          exitDuration={5}
          style={{
            color: '#3F3F46',
            fontSize: 74,
            fontWeight: 600,
          }}
        >
          launch
        </HeadlineClip>
        <HeadlineClip
          name="04a · TERMINAL"
          from={94}
          durationInFrames={32}
          top={78}
          holdEnd={false}
          exitDuration={5}
          style={{
            color: '#111114',
            fontSize: 82,
            fontWeight: 800,
          }}
        >
          TERMINAL
        </HeadlineClip>
        <HeadlineClip
          name="04b · VS CODE"
          from={138}
          durationInFrames={32}
          top={78}
          holdEnd={false}
          exitDuration={5}
          style={{
            color: '#111114',
            fontSize: 82,
            fontWeight: 800,
          }}
        >
          VS CODE
        </HeadlineClip>
        <HeadlineClip
          name="05a · in any"
          from={170}
          durationInFrames={16}
          top={78}
          holdEnd={false}
          exitDuration={5}
          style={{
            color: '#3F3F46',
            fontSize: 74,
            fontWeight: 600,
          }}
        >
          in any
        </HeadlineClip>
        <HeadlineClip
          name="05b · DEVICE"
          from={186}
          durationInFrames={28}
          top={78}
          holdEnd={false}
          exitDuration={5}
          style={{
            color: '#111114',
            fontSize: 82,
            fontWeight: 800,
          }}
        >
          DEVICE
        </HeadlineClip>
        <HeadlineClip
          name="06 · to develop"
          from={214}
          durationInFrames={16}
          top={78}
          holdEnd={false}
          exitDuration={5}
          style={{
            color: '#3F3F46',
            fontSize: 74,
            fontWeight: 600,
          }}
        >
          to develop
        </HeadlineClip>
        <HeadlineClip
          name="08 · ANYWHERE"
          from={246}
          durationInFrames={46}
          top={78}
          holdEnd={false}
          exitDuration={5}
          style={{
            color: '#111114',
            fontSize: 82,
            fontWeight: 800,
          }}
        >
          ANYWHERE
        </HeadlineClip>
        <HeadlineClip
          name="09 · ProotCode"
          from={305}
          durationInFrames={25}
          top={78}
          holdEnd
          exitDuration={5}
          style={{
            color: '#111114',
            fontSize: 82,
            fontWeight: 800,
          }}
        >
          ProotCode
        </HeadlineClip>
      </Track>
    </>
  );
};
