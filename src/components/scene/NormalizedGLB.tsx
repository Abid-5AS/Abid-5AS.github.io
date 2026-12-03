import React, { Component, Suspense, useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

interface ErrorBoundaryProps {
  fallback: React.ReactNode;
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ModelErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface NormalizedGLBInnerProps {
  url: string;
  targetSize: number;
  anchorY: 'bottom' | 'top';
}

const NormalizedGLBInner: React.FC<NormalizedGLBInnerProps> = ({
  url,
  targetSize,
  anchorY,
}) => {
  const { scene } = useGLTF(url);

  const { clonedScene, scale, offset } = useMemo(() => {
    const cloned = scene.clone(true);
    cloned.updateMatrixWorld(true);

    const box = new THREE.Box3().setFromObject(cloned);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z, 0.0001);
    const uniformScale = targetSize / maxDim;

    cloned.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    });

    const offsetY =
      anchorY === 'top' ? -box.max.y * uniformScale : -box.min.y * uniformScale;

    return {
      clonedScene: cloned,
      scale: uniformScale,
      offset: [
        -center.x * uniformScale,
        offsetY,
        -center.z * uniformScale,
      ] as [number, number, number],
    };
  }, [scene, targetSize, anchorY]);

  return <primitive object={clonedScene} scale={scale} position={offset} />;
};

interface NormalizedGLBProps {
  url: string;
  targetSize: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  anchorY?: 'bottom' | 'top';
  fallbackSize?: [number, number, number];
}

export const NormalizedGLB: React.FC<NormalizedGLBProps> = ({
  url,
  targetSize,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  anchorY = 'bottom',
  fallbackSize = [0.3, 0.15, 0.25],
}) => {
  const fallbackMesh = (
    <mesh position={[0, fallbackSize[1] / 2, 0]} castShadow receiveShadow>
      <boxGeometry args={fallbackSize} />
      <meshStandardMaterial color="#232926" roughness={0.6} metalness={0.3} />
    </mesh>
  );

  return (
    <group position={position} rotation={rotation}>
      <ModelErrorBoundary fallback={fallbackMesh}>
        <Suspense fallback={fallbackMesh}>
          <NormalizedGLBInner
            url={url}
            targetSize={targetSize}
            anchorY={anchorY}
          />
        </Suspense>
      </ModelErrorBoundary>
    </group>
  );
};
