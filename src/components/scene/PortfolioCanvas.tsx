import React, { Component } from 'react';
import { Canvas } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { CameraRig } from './CameraRig';
import { DeskEnvironment } from './DeskEnvironment';
import { SceneLighting } from './SceneLighting';

[
  './models/desk.glb',
  './models/lamp.glb',
  './models/plant.glb',
  './models/macbook.glb',
  './models/camera.glb',
  './models/phone.glb',
  './models/monitor.glb',
  './models/keyboard.glb',
  './models/mouse.glb',
  './models/mug.glb',
  './models/pc.glb',
].forEach((path) => useGLTF.preload(path));

interface CanvasErrorState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { children: React.ReactNode },
  CanvasErrorState
> {
  state: CanvasErrorState = { hasError: false };

  static getDerivedStateFromError(): CanvasErrorState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="fixed inset-0 z-0 bg-[#0b0d0c] bg-darkroom-grid flex items-end justify-end p-6">
          <span className="font-mono text-xs text-stone/60">
            WebGL fallback active — clean darkroom surface
          </span>
        </div>
      );
    }
    return this.props.children;
  }
}

export interface PortfolioCanvasProps {
  mode?: 'full' | 'lite';
  paused?: boolean;
  opacity?: number;
}

export const PortfolioCanvas: React.FC<PortfolioCanvasProps> = ({
  mode = 'full',
  paused = false,
  opacity = 1,
}) => {
  const isLite = mode === 'lite';

  return (
    <CanvasErrorBoundary>
      <div
        className="fixed inset-0 z-0 bg-[#0b0d0c]"
        aria-hidden="true"
        data-render-mode={mode}
      >
        <div
          className={`absolute inset-0 ${paused ? 'pointer-events-none' : ''}`}
          style={{
            opacity,
            transition: isLite ? 'opacity 120ms linear' : undefined,
          }}
        >
          <Canvas
            shadows={!isLite}
            dpr={isLite ? 1 : [1, 2]}
            frameloop={isLite && paused ? 'never' : 'always'}
            camera={{ position: [-0.3, 1.44, 3.85], fov: 42, near: 0.1, far: 40 }}
            gl={{
              antialias: !isLite,
              powerPreference: isLite ? 'default' : 'high-performance',
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.08,
            }}
          >
            <SceneLighting />
            <DeskEnvironment />
            <CameraRig />
          </Canvas>
        </div>
      </div>
    </CanvasErrorBoundary>
  );
};
