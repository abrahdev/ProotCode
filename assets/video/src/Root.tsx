import React from 'react';
import { Composition, Folder } from 'remotion';
import { HeadlineClip } from './components/HeadlineClip';
import { OutroFusionScene, OutroLogoClip } from './components/OutroFusionScene';
import { ScenePreviewSlice } from './components/ScenePreviewSlice';
import {
  SpatialDashboardClip,
  SpatialTerminalClip,
  SpatialVRScene,
  SpatialVSCodeClip,
} from './components/SpatialVRScene';
import { StudioStage3D } from './components/StudioStage3D';
import { AmpersandSweep, LensBloomTransition } from './components/Transitions';
import { ProotCodePromo } from './ProotCodePromo';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ProotCodePromo"
        component={ProotCodePromo}
        durationInFrames={330}
        fps={30}
        width={1920}
        height={1080}
      />

      <Folder name="Scenes">
        <Composition
          id="Stage-3D-Devices"
          component={StudioStage3D}
          durationInFrames={248}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            pixelScale: 1,
            questScale: 1,
            keyLightIntensity: 1.32,
            shadowOpacity: 0.13,
            cameraFov: 34,
            showShadows: true,
            style: {
              backgroundColor: '#FFFFFF',
            },
          }}
        />
        <Composition
          id="Scene-01-Linux-Appear"
          component={ScenePreviewSlice}
          durationInFrames={34}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ startFrame: 0 }}
        />
        <Composition
          id="Scene-02-Over-Android"
          component={ScenePreviewSlice}
          durationInFrames={44}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ startFrame: 34 }}
        />
        <Composition
          id="Scene-03-Launch-Landscape"
          component={ScenePreviewSlice}
          durationInFrames={16}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ startFrame: 78 }}
        />
        <Composition
          id="Scene-04-Terminal-VSCode"
          component={ScenePreviewSlice}
          durationInFrames={76}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ startFrame: 94 }}
        />
        <Composition
          id="Scene-05-Flip-To-Quest3"
          component={ScenePreviewSlice}
          durationInFrames={44}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ startFrame: 170 }}
        />
        <Composition
          id="Scene-06-Quest3-Lenses"
          component={ScenePreviewSlice}
          durationInFrames={16}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ startFrame: 214 }}
        />
        <Composition
          id="Scene-07-SpeedZoom-VR"
          component={ScenePreviewSlice}
          durationInFrames={14}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ startFrame: 230 }}
        />
        <Composition
          id="Scene-08-Spatial-VR"
          component={SpatialVRScene}
          durationInFrames={52}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            style: {
              backgroundColor: '#FFFFFF',
            },
          }}
        />
        <Composition
          id="Scene-09-Outro-Fusion"
          component={OutroFusionScene}
          durationInFrames={36}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            style: {
              backgroundColor: '#FFFFFF',
            },
          }}
        />
      </Folder>

      <Folder name="Elements">
        <Composition
          id="Headline"
          component={HeadlineClip}
          durationInFrames={30}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            children: 'ProotCode',
            top: 78,
            holdEnd: false,
            exitDuration: 5,
            style: {
              color: '#111114',
              fontSize: 82,
              fontWeight: 800,
            },
          }}
        />
        <Composition
          id="Ampersand-Sweep"
          component={AmpersandSweep}
          durationInFrames={12}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            children: '&',
            travelX: 1160,
            topPercent: 52,
            style: {
              color: '#111114',
              fontSize: 132,
              fontWeight: 800,
            },
          }}
        />
        <Composition
          id="Lens-Bloom"
          component={LensBloomTransition}
          durationInFrames={10}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            vignetteOpacity: 0.28,
            bloomColor: '#FFFFFF',
          }}
        />
        <Composition
          id="VR-Dashboard-Window"
          component={SpatialDashboardClip}
          durationInFrames={52}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            windowWidth: 490,
            offsetX: 0,
            rotateY: 0,
            floatAmplitude: 9,
          }}
        />
        <Composition
          id="VR-VSCode-Window"
          component={SpatialVSCodeClip}
          durationInFrames={52}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            windowWidth: 600,
            depthZ: 0,
            floatAmplitude: 7,
          }}
        />
        <Composition
          id="VR-Terminal-Window"
          component={SpatialTerminalClip}
          durationInFrames={52}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            windowWidth: 510,
            offsetX: 0,
            rotateY: 0,
            floatAmplitude: 9,
          }}
        />
        <Composition
          id="ProotCode-Logo"
          component={OutroLogoClip}
          durationInFrames={25}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            logoSize: 230,
            roundedRadius: 230,
            splitDuration: 11,
          }}
        />
      </Folder>
    </>
  );
};
