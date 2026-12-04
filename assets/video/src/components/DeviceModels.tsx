import React, { useEffect, useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import { staticFile } from 'remotion';
import * as THREE from 'three';
import {
  createScreenCanvas,
  renderPhoneScreenTexture,
  ScreenMode,
} from '../ui/ScreenTextures';

const PIXEL_GLB = staticFile('models/google-pixel.glb');
const QUEST_GLB = staticFile('models/meta-quest-3.glb');
const QUEST_BASE_ROTATION_Y = 0;

useGLTF.preload(PIXEL_GLB);
useGLTF.preload(QUEST_GLB);

export interface GooglePixel3DProps {
  screenMode: ScreenMode;
  localFrame: number;
  fps: number;
  landscapeTexture?: boolean;
  screenTransitionOverlayAlpha?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  opacity?: number;
  clayBlend?: number;
}

export interface MetaQuest3DProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  opacity?: number;
  clayBlend?: number;
}

interface PreparedModel {
  scene: THREE.Group;
  center: THREE.Vector3;
  normScale: number;
  materials: THREE.Material[];
  screenMaterial: THREE.MeshStandardMaterial | null;
  clayUniform: { value: number };
}

const attachClayUniform = (
  mat: THREE.MeshStandardMaterial,
  clayUniform: { value: number },
): void => {
  mat.customProgramCacheKey = () => 'prootcode-clay-coat-v1';
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uClayBlend = clayUniform;
    shader.fragmentShader = `uniform float uClayBlend;\n${shader.fragmentShader}`
      .replace(
        '#include <map_fragment>',
        '#include <map_fragment>\ndiffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.86, 0.87, 0.89), uClayBlend);',
      )
      .replace(
        '#include <roughnessmap_fragment>',
        '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.44, uClayBlend);',
      )
      .replace(
        '#include <metalnessmap_fragment>',
        '#include <metalnessmap_fragment>\nmetalnessFactor = mix(metalnessFactor, 0.04, uClayBlend);',
      )
      .replace(
        '#include <emissivemap_fragment>',
        '#include <emissivemap_fragment>\ntotalEmissiveRadiance *= (1.0 - uClayBlend);',
      );
  };
};

const cloneAndPrepareModel = (
  sourceScene: THREE.Group,
  normalizeBy: 'height' | 'width',
  targetExtent: number,
  customizeMaterial?: (mat: THREE.MeshStandardMaterial, meshName: string) => void,
): PreparedModel => {
  const cloned = sourceScene.clone(true);
  const materials: THREE.Material[] = [];
  const clayUniform = { value: 0 };
  let screenMaterial: THREE.MeshStandardMaterial | null = null;

  cloned.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh)) {
      return;
    }

    const cloneMat = (mat: THREE.Material): THREE.Material => {
      const next = mat.clone();
      next.userData.origTransparent = next.transparent;
      next.userData.origOpacity = next.opacity;
      if (next instanceof THREE.MeshStandardMaterial) {
        if (obj.name === 'PixelScreen' || next.name === 'PixelScreenMat') {
          screenMaterial = next;
        }
        customizeMaterial?.(next, obj.name);
        attachClayUniform(next, clayUniform);
      }
      materials.push(next);
      return next;
    };

    if (Array.isArray(obj.material)) {
      obj.material = obj.material.map(cloneMat);
    } else if (obj.material) {
      obj.material = cloneMat(obj.material);
    }
  });

  const box = new THREE.Box3().setFromObject(cloned);
  const center = new THREE.Vector3();
  const size = new THREE.Vector3();
  box.getCenter(center);
  box.getSize(size);

  const axisSize = normalizeBy === 'height' ? size.y : size.x;
  const normScale = axisSize > 0 ? targetExtent / axisSize : 1;

  return {
    scene: cloned,
    center,
    normScale,
    materials,
    screenMaterial,
    clayUniform,
  };
};

const applyGroupOpacity = (materials: THREE.Material[], opacity: number): void => {
  const clamped = Math.max(0, Math.min(1, opacity));
  const isFading = clamped < 0.999;

  for (const mat of materials) {
    const origTransparent = Boolean(mat.userData.origTransparent);
    const origOpacity =
      typeof mat.userData.origOpacity === 'number' ? mat.userData.origOpacity : 1;

    mat.transparent = isFading || origTransparent;
    mat.opacity = origOpacity * clamped;
    mat.depthWrite = isFading ? false : !origTransparent;
  }
};

export const GooglePixel3D: React.FC<GooglePixel3DProps> = ({
  screenMode,
  localFrame,
  fps,
  landscapeTexture = false,
  screenTransitionOverlayAlpha = 0,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  opacity = 1,
  clayBlend = 0,
}) => {
  const gltf = useGLTF(PIXEL_GLB);

  const screenAssets = useMemo(() => {
    const canvas = createScreenCanvas(928, 2048);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.generateMipmaps = true;
    texture.center.set(0.5, 0.5);
    return { canvas, texture };
  }, []);

  const prepared = useMemo(() => {
    return cloneAndPrepareModel(gltf.scene, 'height', 2.4, (mat, meshName) => {
      if (meshName === 'PixelScreen' || mat.name === 'PixelScreenMat') {
        mat.color.set('#ffffff');
        mat.map = screenAssets.texture;
        mat.emissive.set('#ffffff');
        mat.emissiveMap = screenAssets.texture;
        mat.emissiveIntensity = 0.72;
        mat.roughness = 0.14;
        mat.metalness = 0.0;
        mat.needsUpdate = true;
      } else if (mat.name === 'PorcelainBackGlass') {
        mat.roughness = 0.36;
        mat.envMapIntensity = 0.95;
      } else if (mat.name === 'BrushedAluminum') {
        mat.envMapIntensity = 1.25;
      }
    });
  }, [gltf.scene, screenAssets.texture]);

  useEffect(() => {
    return () => {
      screenAssets.texture.dispose();
      for (const mat of prepared.materials) {
        mat.dispose();
      }
    };
  }, [prepared.materials, screenAssets.texture]);

  useMemo(() => {
    const { canvas, texture } = screenAssets;
    const targetW = landscapeTexture ? 2208 : 928;
    const targetH = landscapeTexture ? 1024 : 2048;

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    texture.center.set(0.5, 0.5);
    texture.rotation = landscapeTexture ? -Math.PI / 2 : 0;

    renderPhoneScreenTexture(canvas, screenMode, localFrame, fps);

    if (screenTransitionOverlayAlpha > 0.001) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = `rgba(17, 17, 20, ${Math.min(1, screenTransitionOverlayAlpha)})`;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    }

    texture.needsUpdate = true;
  }, [
    screenAssets,
    screenMode,
    localFrame,
    fps,
    landscapeTexture,
    screenTransitionOverlayAlpha,
  ]);

  useMemo(() => {
    applyGroupOpacity(prepared.materials, opacity);
  }, [prepared.materials, opacity]);

  useMemo(() => {
    prepared.clayUniform.value = Math.max(0, Math.min(1, clayBlend));
  }, [prepared.clayUniform, clayBlend]);

  const totalScale = prepared.normScale * scale;

  return (
    <group position={position} rotation={rotation} scale={totalScale}>
      <group
        position={[-prepared.center.x, -prepared.center.y, -prepared.center.z]}
      >
        <primitive object={prepared.scene} />
      </group>
    </group>
  );
};

export const MetaQuest3D: React.FC<MetaQuest3DProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  opacity = 1,
  clayBlend = 0,
}) => {
  const gltf = useGLTF(QUEST_GLB);

  const prepared = useMemo(() => {
    return cloneAndPrepareModel(gltf.scene, 'width', 2.15, (mat) => {
      mat.envMapIntensity = 0.85;
    });
  }, [gltf.scene]);

  useEffect(() => {
    return () => {
      for (const mat of prepared.materials) {
        mat.dispose();
      }
    };
  }, [prepared.materials]);

  useMemo(() => {
    applyGroupOpacity(prepared.materials, opacity);
  }, [prepared.materials, opacity]);

  useMemo(() => {
    prepared.clayUniform.value = Math.max(0, Math.min(1, clayBlend));
  }, [prepared.clayUniform, clayBlend]);

  const totalScale = prepared.normScale * scale;

  return (
    <group position={position} rotation={rotation} scale={totalScale}>
      <group rotation={[0, QUEST_BASE_ROTATION_Y, 0]}>
        <group
          position={[-prepared.center.x, -prepared.center.y, -prepared.center.z]}
        >
          <primitive object={prepared.scene} />
        </group>
      </group>
    </group>
  );
};
