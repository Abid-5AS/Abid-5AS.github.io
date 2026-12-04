import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { DESK_HOTSPOTS, LIGHTING_PRESETS } from '../../data/portfolio';
import { useScene } from '../../context/SceneContext';

const _warmColor = new THREE.Color('#ffba75');
const _neutralColor = new THREE.Color('#fff5ea');
const _coolColor = new THREE.Color('#cfe4ff');
const _kelvinResult = new THREE.Color();
const _bgTarget = new THREE.Color();
const _rimTarget = new THREE.Color();

function kelvinToColor(kelvin: number): THREE.Color {
  const t = THREE.MathUtils.clamp((kelvin - 2700) / (6500 - 2700), 0, 1);
  if (t < 0.5) {
    return _kelvinResult.copy(_warmColor).lerp(_neutralColor, t * 2);
  }
  return _kelvinResult.copy(_neutralColor).lerp(_coolColor, (t - 0.5) * 2);
}

export const SceneLighting: React.FC = () => {
  const {
    cameraSettings,
    hoveredProjectRef,
    focusedDeskObject,
    hoveredDeskObject,
  } = useScene();
  const { gl, scene } = useThree();

  const ambientRef = useRef<THREE.HemisphereLight>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const lampLightRef = useRef<THREE.PointLight>(null);
  const rimLightRef = useRef<THREE.PointLight>(null);

  useFrame((_, delta) => {
    const preset = LIGHTING_PRESETS[cameraSettings.preset];

    gl.toneMappingExposure = THREE.MathUtils.damp(
      gl.toneMappingExposure,
      cameraSettings.exposure,
      5,
      delta
    );

    if (scene.background instanceof THREE.Color) {
      scene.background.lerp(
        _bgTarget.set(preset.bgColor),
        1 - Math.exp(-4 * delta)
      );
    }

    if (ambientRef.current) {
      ambientRef.current.intensity = THREE.MathUtils.damp(
        ambientRef.current.intensity,
        preset.ambientIntensity,
        5,
        delta
      );
    }

    if (keyLightRef.current) {
      keyLightRef.current.intensity = THREE.MathUtils.damp(
        keyLightRef.current.intensity,
        cameraSettings.keyIntensity,
        6,
        delta
      );
      keyLightRef.current.color.lerp(
        kelvinToColor(cameraSettings.warmthKelvin),
        1 - Math.exp(-5 * delta)
      );
    }

    if (lampLightRef.current) {
      lampLightRef.current.intensity = THREE.MathUtils.damp(
        lampLightRef.current.intensity,
        preset.lampIntensity,
        5,
        delta
      );
    }

    if (rimLightRef.current) {
      const deviceAccent = focusedDeskObject
        ? DESK_HOTSPOTS[focusedDeskObject].accent
        : hoveredDeskObject
        ? DESK_HOTSPOTS[hoveredDeskObject].accent
        : undefined;
      _rimTarget.set(
        hoveredProjectRef.current?.accent ?? deviceAccent ?? preset.rimColor
      );
      rimLightRef.current.color.lerp(_rimTarget, 1 - Math.exp(-5 * delta));
      rimLightRef.current.intensity = THREE.MathUtils.damp(
        rimLightRef.current.intensity,
        deviceAccent || hoveredProjectRef.current ? 2.7 : 1.7,
        5,
        delta
      );
    }
  });

  return (
    <>
      <color attach="background" args={['#0b0d0c']} />
      <fog attach="fog" args={['#0b0d0c', 9.5, 22]} />

      <hemisphereLight
        ref={ambientRef}
        args={['#1e2c27', '#080a09', 0.72]}
      />

      <directionalLight
        ref={keyLightRef}
        position={[3.8, 5.2, 4.2]}
        intensity={1.5}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={0.5}
        shadow-camera-far={18}
        shadow-camera-left={-5.5}
        shadow-camera-right={10.5}
        shadow-camera-top={3.5}
        shadow-camera-bottom={-3.5}
        shadow-bias={-0.0005}
      />

      {/* Warm tungsten desk lamp pool centered under architect lamp shade */}
      <pointLight
        ref={lampLightRef}
        position={[-1.08, 0.56, -0.05]}
        color="#ffbe6b"
        intensity={2.9}
        distance={4.5}
        decay={2}
      />

      {/* Warm gallery picture-wash lights matching desk lamp tungsten tone */}
      <pointLight
        position={[4.45, 1.48, -0.68]}
        color="#ffcf8b"
        intensity={1.35}
        distance={4.8}
        decay={2}
      />
      <pointLight
        position={[5.85, 1.48, -0.68]}
        color="#ffcf8b"
        intensity={1.35}
        distance={4.8}
        decay={2}
      />

      {/* Reactive rim light tracking active desk device / hovered project */}
      <pointLight
        ref={rimLightRef}
        position={[4.2, 2.2, -1.6]}
        color="#34d399"
        intensity={1.7}
        distance={11}
        decay={1.6}
      />
    </>
  );
};
