'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';

function HolographicCore() {
  const coreRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    if (coreRef.current) {
      coreRef.current.rotation.y = time * 0.3;
      coreRef.current.rotation.x = time * 0.15;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = time * 0.4;
      ring1Ref.current.rotation.x = time * 0.2;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -time * 0.3;
      ring2Ref.current.rotation.y = time * 0.1;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = -time * 0.2;
      ring3Ref.current.rotation.z = time * 0.15;
    }
  });

  return (
    <group>
      {/* Central Holographic Wobbly Cyber Core (represents the AI avatar) */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[2, 2]} />
        <MeshDistortMaterial
          color="#38bdf8"
          distort={0.4}
          speed={3}
          roughness={0.2}
          metalness={0.8}
          wireframe
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* Solid inner glass core */}
      <mesh>
        <sphereGeometry args={[1.3, 32, 32]} />
        <meshPhysicalMaterial
          color="#2563eb"
          roughness={0.1}
          transmission={0.8}
          thickness={1.5}
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* Concentric Holographic Rings */}
      {/* Outer Ring 1 */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[3.2, 0.05, 8, 100]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.4} wireframe />
      </mesh>

      {/* Mid Ring 2 */}
      <mesh ref={ring2Ref} rotation={[Math.PI / 4, Math.PI / 4, 0]}>
        <torusGeometry args={[2.7, 0.04, 8, 80]} />
        <meshBasicMaterial color="#2563eb" transparent opacity={0.5} wireframe />
      </mesh>

      {/* Inner Ring 3 */}
      <mesh ref={ring3Ref} rotation={[Math.PI / 2, 0, Math.PI / 4]}>
        <torusGeometry args={[2.2, 0.03, 6, 60]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.3} wireframe />
      </mesh>

      {/* Glowing Orbiting particles inside the avatar space */}
      <group>
        {[...Array(12)].map((_, i) => {
          const angle = (i / 12) * Math.PI * 2;
          const radius = 3.5;
          const x = Math.cos(angle) * radius;
          const z = Math.sin(angle) * radius;
          const y = (((i * 5 + 3) % 10) - 5) / 5;

          return (
            <mesh key={i} position={[x, y, z]}>
              <boxGeometry args={[0.08, 0.08, 0.08]} />
              <meshBasicMaterial color="#38bdf8" />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

export default function Avatar3D() {
  return (
    <div className="w-full h-[350px] md:h-[500px] relative select-none">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 50 }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[5, 5, 5]} intensity={2} color="#38bdf8" />
        <pointLight position={[-5, -5, -5]} intensity={1.5} color="#2563eb" />
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
          <HolographicCore />
        </Float>
      </Canvas>
    </div>
  );
}
