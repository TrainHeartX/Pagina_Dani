import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function ReishiBottle3D({ isHovered = false, activeIngredient = 'Ganoderma Lucidum' }) {
  const bottleGroup = useRef();
  const particlesRef = useRef();

  // Generate 40 micro spore particles inside the bottle
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < 40; i++) {
      const x = (Math.random() - 0.5) * 0.7;
      const y = (Math.random() - 0.5) * 1.2 - 0.1;
      const z = (Math.random() - 0.5) * 0.7;
      const scale = Math.random() * 0.04 + 0.02;
      const speed = Math.random() * 0.02 + 0.01;
      temp.push({ x, y, z, scale, speed, initialY: y });
    }
    return temp;
  }, []);

  const targetRotSpeed = useRef(0.4);

  useFrame((state, delta) => {
    if (bottleGroup.current) {
      const desiredSpeed = isHovered ? 1.0 : 0.35;
      targetRotSpeed.current = THREE.MathUtils.lerp(targetRotSpeed.current, desiredSpeed, delta * 3);
      bottleGroup.current.rotation.y += delta * targetRotSpeed.current;
      bottleGroup.current.position.y = Math.sin(state.clock.elapsedTime * 1.8) * 0.06;
      bottleGroup.current.rotation.z = Math.sin(state.clock.elapsedTime * 1.2) * 0.03;
    }

    if (particlesRef.current) {
      particlesRef.current.children.forEach((child, idx) => {
        child.position.y += Math.sin(state.clock.elapsedTime * 2 + idx) * 0.002;
        child.rotation.x += 0.02;
        child.rotation.y += 0.01;
      });
    }
  });

  return (
    <group ref={bottleGroup} scale={1.1}>
      {/* Bottle Main Cylinder (Amber Glass) */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.6, 0.65, 1.6, 32]} />
        <meshPhysicalMaterial
          color="#3D1C06"
          transmission={0.65}
          opacity={0.9}
          transparent={true}
          roughness={0.15}
          ior={1.5}
          thickness={0.8}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* Bottle Neck */}
      <mesh position={[0, 0.95, 0]}>
        <cylinderGeometry args={[0.38, 0.48, 0.3, 32]} />
        <meshPhysicalMaterial color="#3D1C06" transmission={0.6} transparent={true} roughness={0.1} />
      </mesh>

      {/* Gold Cap */}
      <mesh position={[0, 1.2, 0]} castShadow>
        <cylinderGeometry args={[0.42, 0.42, 0.25, 32]} />
        <meshStandardMaterial
          color="#D4AF37"
          metalness={0.95}
          roughness={0.15}
          emissive="#4A3B00"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Gold Label Wrap */}
      <mesh position={[0, -0.05, 0]}>
        <cylinderGeometry args={[0.61, 0.66, 1.05, 32, 1, true, 0, Math.PI * 1.6]} />
        <meshStandardMaterial
          color="#150B07"
          roughness={0.3}
          metalness={0.5}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Emblem Plate */}
      <mesh position={[0, 0, 0.62]}>
        <planeGeometry args={[0.8, 0.8]} />
        <meshStandardMaterial
          color="#D4AF37"
          metalness={0.85}
          roughness={0.2}
          emissive="#2A1B02"
        />
      </mesh>

      {/* Micro Spores Floating Particles Inside */}
      <group ref={particlesRef}>
        {particles.map((p, i) => (
          <mesh key={i} position={[p.x, p.y, p.z]}>
            <sphereGeometry args={[p.scale, 8, 8]} />
            <meshStandardMaterial
              color="#FFD700"
              emissive="#FF8C00"
              emissiveIntensity={0.8}
              roughness={0.1}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}
