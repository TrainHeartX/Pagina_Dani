import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function GanoBag3D({ activeColor = '#D4AF37', isHovered = false }) {
  const meshGroupRef = useRef();

  useFrame((state, delta) => {
    if (meshGroupRef.current) {
      // Gentle floating and subtle rotation
      meshGroupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.08;
      meshGroupRef.current.rotation.y += delta * (isHovered ? 0.8 : 0.3);
      if (isHovered) {
        meshGroupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 3) * 0.05;
      } else {
        meshGroupRef.current.rotation.x = THREE.MathUtils.lerp(meshGroupRef.current.rotation.x, 0, 0.1);
      }
    }
  });

  return (
    <group ref={meshGroupRef} scale={1.2}>
      {/* Main Bag Body - Pouch shape with smooth bevel */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.4, 2.2, 0.6, 16, 16, 16]} />
        <meshPhysicalMaterial
          color="#1A0D08"
          roughness={0.25}
          metalness={0.4}
          clearcoat={0.6}
          clearcoatRoughness={0.2}
          reflectivity={0.9}
        />
      </mesh>

      {/* Top Seal Fold */}
      <mesh position={[0, 1.15, 0]} castShadow>
        <boxGeometry args={[1.45, 0.15, 0.2]} />
        <meshStandardMaterial color="#8B0000" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Golden Foil Label Front */}
      <mesh position={[0, 0, 0.305]} castShadow>
        <planeGeometry args={[1.2, 1.8]} />
        <meshStandardMaterial
          color={activeColor}
          roughness={0.2}
          metalness={0.8}
          emissive="#3A2506"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Reishi Emblem Badge (Center Star/Logo Ring) */}
      <mesh position={[0, 0.3, 0.315]}>
        <ringGeometry args={[0.2, 0.32, 32]} />
        <meshBasicMaterial color="#E6C280" side={THREE.DoubleSide} />
      </mesh>

      {/* Gold Trim Accents */}
      <mesh position={[0, -0.9, 0.31]}>
        <boxGeometry args={[1.2, 0.08, 0.01]} />
        <meshStandardMaterial color="#FFD700" metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  );
}
