import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export default function CinematicScrollRig({ scrollProgress = 0, isExploded = false }) {
  const { camera } = useThree();
  const currentPos = useRef(new THREE.Vector3(0, 0, 4.5));
  const currentTarget = useRef(new THREE.Vector3(0, 0, 0));

  useFrame(() => {
    // Determine target camera position and focal point based on scroll progress (0 to 1)
    let targetPos = new THREE.Vector3(0, 0.4, 4.5);
    let lookTarget = new THREE.Vector3(0, 0, 0);

    if (scrollProgress < 0.25) {
      // Phase 1: Gano Bag Approach (Incline angle)
      const p = scrollProgress / 0.25;
      targetPos.set(THREE.MathUtils.lerp(-0.8, -0.4, p), THREE.MathUtils.lerp(0.5, 0.2, p), THREE.MathUtils.lerp(4.5, 3.8, p));
      lookTarget.set(THREE.MathUtils.lerp(0, -0.2, p), 0, 0);
    } else if (scrollProgress < 0.50) {
      // Phase 2: Orbit transition to Reishi Bottle
      const p = (scrollProgress - 0.25) / 0.25;
      targetPos.set(THREE.MathUtils.lerp(-0.4, 0.9, p), THREE.MathUtils.lerp(0.2, 0.6, p), THREE.MathUtils.lerp(3.8, 3.2, p));
      lookTarget.set(THREE.MathUtils.lerp(-0.2, 0.4, p), 0.1, 0);
    } else if (scrollProgress < 0.75) {
      // Phase 3: Macro-Zoom Explosion (Zoom into spores)
      const p = (scrollProgress - 0.50) / 0.25;
      targetPos.set(THREE.MathUtils.lerp(0.9, 0, p), THREE.MathUtils.lerp(0.6, 0.1, p), THREE.MathUtils.lerp(3.2, 2.2, p));
      lookTarget.set(THREE.MathUtils.lerp(0.4, 0, p), 0, 0);
    } else {
      // Phase 4: Pull back to global overview
      const p = (scrollProgress - 0.75) / 0.25;
      targetPos.set(THREE.MathUtils.lerp(0, 0, p), THREE.MathUtils.lerp(0.1, 0.8, p), THREE.MathUtils.lerp(2.2, 5.0, p));
      lookTarget.set(0, 0, 0);
    }

    // Smooth lerp for 60 FPS fluidity
    currentPos.current.lerp(targetPos, 0.08);
    currentTarget.current.lerp(lookTarget, 0.08);

    camera.position.copy(currentPos.current);
    camera.lookAt(currentTarget.current);
  });

  return null;
}
