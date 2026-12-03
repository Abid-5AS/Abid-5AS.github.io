import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { DeskObjectId, FocalLength } from '../../types/portfolio';
import { useScene } from '../../context/SceneContext';

const FOCAL_TO_FOV: Record<FocalLength, number> = {
  24: 54,
  35: 42,
  50: 32,
  85: 22,
};

const DESK_FOCUS_SHOTS: Record<
  DeskObjectId,
  { pos: [number, number, number]; look: [number, number, number] }
> = {
  smartphone: { pos: [0.68, 0.72, 1.48], look: [0.78, 0.16, 0.18] },
  laptop: { pos: [-0.62, 0.85, 1.55], look: [-0.92, 0.28, -0.16] },
  pc: { pos: [0.58, 0.92, 2.05], look: [0.42, 0.42, -0.18] },
  camera: { pos: [-0.42, 0.65, 1.48], look: [-0.56, 0.12, 0.28] },
};

export const CameraRig: React.FC = () => {
  const {
    cameraSettings,
    scrollProgressRef,
    pointerRef,
    hoveredProjectRef,
    focusedDeskObject,
  } = useScene();
  const { camera } = useThree();

  const currentLookAt = useRef(new THREE.Vector3(-0.18, 0.34, -0.08));
  const targetPos = useRef(new THREE.Vector3(-0.3, 1.44, 3.85));
  const targetLook = useRef(new THREE.Vector3(-0.18, 0.34, -0.08));
  const projectVec = useRef(new THREE.Vector3());

  useFrame((_, delta) => {
    const persp = camera as THREE.PerspectiveCamera;
    const targetFov = FOCAL_TO_FOV[cameraSettings.focalLength];
    if (Math.abs(persp.fov - targetFov) > 0.01) {
      persp.fov = THREE.MathUtils.damp(persp.fov, targetFov, 5.5, delta);
      persp.updateProjectionMatrix();
    }

    const p = scrollProgressRef.current;

    if (focusedDeskObject && p < 0.18 && !cameraSettings.focusMode) {
      const shot = DESK_FOCUS_SHOTS[focusedDeskObject];
      targetPos.current.set(...shot.pos);
      targetLook.current.set(...shot.look);
    } else if (p <= 0.55) {
      const t = THREE.MathUtils.smoothstep(p / 0.55, 0, 1);
      targetPos.current.set(
        THREE.MathUtils.lerp(-0.3, 3.65, t),
        THREE.MathUtils.lerp(1.44, 1.34, t),
        THREE.MathUtils.lerp(3.85, 3.7, t)
      );
      targetLook.current.set(
        THREE.MathUtils.lerp(-0.18, 3.65, t),
        THREE.MathUtils.lerp(0.34, 0.52, t),
        THREE.MathUtils.lerp(-0.08, -0.5, t)
      );
    } else {
      const t = THREE.MathUtils.smoothstep((p - 0.55) / 0.45, 0, 1);
      targetPos.current.set(
        THREE.MathUtils.lerp(3.65, 5.45, t),
        THREE.MathUtils.lerp(1.34, 1.38, t),
        THREE.MathUtils.lerp(3.7, 3.45, t)
      );
      targetLook.current.set(
        THREE.MathUtils.lerp(3.65, 5.4, t),
        THREE.MathUtils.lerp(0.52, 0.56, t),
        THREE.MathUtils.lerp(-0.5, -0.55, t)
      );
    }

    if (
      cameraSettings.cursorFollow &&
      !cameraSettings.focusMode &&
      !focusedDeskObject
    ) {
      targetPos.current.x += pointerRef.current.x * 0.3;
      targetPos.current.y += pointerRef.current.y * 0.16;
      targetLook.current.x += pointerRef.current.x * 0.12;
      targetLook.current.y += pointerRef.current.y * 0.08;

      if (hoveredProjectRef.current && p > 0.2) {
        const [ax, ay, az] = hoveredProjectRef.current.anchor;
        projectVec.current.set(ax, ay, az);
        targetLook.current.lerp(projectVec.current, 0.25);
      }
    }

    const dampSpeed = focusedDeskObject ? 6.5 : 4.5;
    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      targetPos.current.x,
      dampSpeed,
      delta
    );
    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      targetPos.current.y,
      dampSpeed,
      delta
    );
    camera.position.z = THREE.MathUtils.damp(
      camera.position.z,
      targetPos.current.z,
      dampSpeed,
      delta
    );

    currentLookAt.current.x = THREE.MathUtils.damp(
      currentLookAt.current.x,
      targetLook.current.x,
      dampSpeed + 0.5,
      delta
    );
    currentLookAt.current.y = THREE.MathUtils.damp(
      currentLookAt.current.y,
      targetLook.current.y,
      dampSpeed + 0.5,
      delta
    );
    currentLookAt.current.z = THREE.MathUtils.damp(
      currentLookAt.current.z,
      targetLook.current.z,
      dampSpeed + 0.5,
      delta
    );

    camera.lookAt(currentLookAt.current);
  });

  return null;
};
