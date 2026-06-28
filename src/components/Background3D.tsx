'use client';

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import * as THREE from 'three';

// Mouse parallax controller
function SceneContent() {
  const pointsRef = useRef<THREE.Points>(null);
  const shapesGroupRef = useRef<THREE.Group>(null);
  const { mouse } = useThree();

  // Create random points for the floating particle field
  const particleCount = 400;
  const positions = useMemo(() => {
    const arr = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      arr[i] = (Math.random() - 0.5) * 45; // X
      arr[i + 1] = (Math.random() - 0.5) * 45; // Y
      arr[i + 2] = (Math.random() - 0.5) * 45; // Z
    }
    return arr;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // Rotate particle cloud and apply mouse parallax drift
    if (pointsRef.current) {
      pointsRef.current.rotation.y = time * 0.02;
      pointsRef.current.rotation.x = time * 0.01;
      
      // Interpolate position based on mouse position
      pointsRef.current.position.x += (mouse.x * 3 - pointsRef.current.position.x) * 0.05;
      pointsRef.current.position.y += (mouse.y * 3 - pointsRef.current.position.y) * 0.05;
    }

    // Rotate glass spheres and wireframe shapes
    if (shapesGroupRef.current) {
      shapesGroupRef.current.rotation.y = time * 0.05;
      shapesGroupRef.current.rotation.x = time * 0.03;
      
      shapesGroupRef.current.position.x += (-mouse.x * 2 - shapesGroupRef.current.position.x) * 0.05;
      shapesGroupRef.current.position.y += (-mouse.y * 2 - shapesGroupRef.current.position.y) * 0.05;
    }
  });

  return (
    <>
      {/* Stars Background */}
      <Stars radius={120} depth={60} count={3500} factor={6} saturation={0.5} fade speed={1.5} />

      {/* Floating Particle Cloud */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.12}
          color="#38bdf8"
          transparent
          opacity={0.6}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Interactive 3D Objects */}
      <group ref={shapesGroupRef}>
        {/* Wireframe Icosahedron 1 */}
        <mesh position={[-6, 4, -10]} rotation={[0.5, 0.2, 0.1]}>
          <icosahedronGeometry args={[2.5, 1]} />
          <meshBasicMaterial
            color="#2563eb"
            wireframe
            transparent
            opacity={0.12}
          />
        </mesh>

        {/* Wireframe Torus 2 */}
        <mesh position={[7, -5, -8]} rotation={[1, 0.4, 0.2]}>
          <torusGeometry args={[2, 0.6, 8, 24]} />
          <meshBasicMaterial
            color="#38bdf8"
            wireframe
            transparent
            opacity={0.1}
          />
        </mesh>

        {/* Glass Sphere 1 */}
        <mesh position={[-4, -3, -6]}>
          <sphereGeometry args={[1.2, 32, 32]} />
          <meshPhysicalMaterial
            roughness={0.1}
            transmission={0.9}
            thickness={1.5}
            envMapIntensity={1}
            clearcoat={1}
            clearcoatRoughness={0.1}
            color="#38bdf8"
            transparent
            opacity={0.3}
          />
        </mesh>

        {/* Glass Sphere 2 */}
        <mesh position={[5, 3, -5]}>
          <sphereGeometry args={[0.8, 32, 32]} />
          <meshPhysicalMaterial
            roughness={0.15}
            transmission={0.8}
            thickness={1}
            envMapIntensity={1.2}
            clearcoat={1}
            color="#2563eb"
            transparent
            opacity={0.25}
          />
        </mesh>
      </group>
    </>
  );
}

export default function Background3D() {
  return (
    <div className="fixed inset-0 w-full h-full -z-20 pointer-events-none select-none overflow-hidden bg-[#070b13]">
      <Canvas
        camera={{ position: [0, 0, 15], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
        }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#38bdf8" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#2563eb" />
        <directionalLight position={[0, 5, 5]} intensity={0.5} />
        <SceneContent />
      </Canvas>
    </div>
  );
}
