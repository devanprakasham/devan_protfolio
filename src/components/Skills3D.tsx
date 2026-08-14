'use client';

import React, { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

interface Skill {
  name: string;
  percentage: number;
  color: string;
}

const skillsList: Skill[] = [
  { name: 'Flutter', percentage: 92, color: '#38bdf8' },
  { name: 'Dart', percentage: 88, color: '#0ea5e9' },
  { name: 'Swift', percentage: 80, color: '#ff4500' },
  { name: 'Firebase', percentage: 85, color: '#f59e0b' },
  { name: 'REST API', percentage: 88, color: '#10b981' },
  { name: 'Git', percentage: 80, color: '#f43f5e' },
  { name: 'GitHub', percentage: 85, color: '#a855f7' },
  { name: 'HTML', percentage: 90, color: '#ef4444' },
  { name: 'CSS', percentage: 85, color: '#3b82f6' },
  { name: 'JavaScript', percentage: 82, color: '#eab308' },
  { name: 'UI/UX', percentage: 78, color: '#ec4899' },
  { name: 'Problem Solving', percentage: 88, color: '#22c55e' },
];

function generateDeterministicParticles(seed: number) {
  const count = 25;
  const arr = new Float32Array(count * 3);
  const speeds: { x: number; y: number; z: number }[] = [];
  for (let i = 0; i < count; i++) {
    const angle = ((i * 137.5 + seed * 45) % 360) * (Math.PI / 180);
    const speed = 1.2 + ((i + seed) % 5) * 0.4;
    speeds.push({
      x: Math.cos(angle) * speed,
      y: Math.sin(angle) * speed,
      z: ((((i * 7 + seed) % 10) - 5) / 5) * 1.5,
    });
    arr[i * 3] = 0;
    arr[i * 3 + 1] = 0;
    arr[i * 3 + 2] = 0;
  }
  return { positions: arr, speeds };
}

function SkillSphere({ skill, position, index }: { skill: Skill; position: [number, number, number]; index: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  // Generate local burst particles for hover effect deterministically
  const localParticles = useMemo(() => generateDeterministicParticles(index), [index]);


  const particleMeshRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    if (meshRef.current) {
      // Gentle self-rotation & floating bounce
      meshRef.current.rotation.y = time * 0.5;
      meshRef.current.position.y = position[1] + Math.sin(time + skill.name.length) * 0.15;
    }

    // Local particle burst animation when hovered
    if (particleMeshRef.current && hovered) {
      const posAttr = particleMeshRef.current.geometry.attributes.position;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < localParticles.speeds.length; i++) {
        arr[i * 3] += localParticles.speeds[i].x * 0.03;
        arr[i * 3 + 1] += localParticles.speeds[i].y * 0.03;
        arr[i * 3 + 2] += localParticles.speeds[i].z * 0.03;

        // Reset if particles expand too far
        const dist = Math.sqrt(arr[i * 3] ** 2 + arr[i * 3 + 1] ** 2 + arr[i * 3 + 2] ** 2);
        if (dist > 2.5) {
          arr[i * 3] = 0;
          arr[i * 3 + 1] = 0;
          arr[i * 3 + 2] = 0;
        }
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* Skill Sphere */}
      <mesh
        ref={meshRef}
        position={position}
        onPointerOver={() => {
          setHovered(true);
        }}
        onPointerOut={() => {
          setHovered(false);
        }}
        scale={hovered ? 1.35 : 1}
      >
        <sphereGeometry args={[0.55, 32, 32]} />
        <meshPhysicalMaterial
          roughness={0.15}
          transmission={0.6}
          thickness={0.8}
          clearcoat={1.0}
          color={hovered ? skill.color : '#0f172a'}
          emissive={skill.color}
          emissiveIntensity={hovered ? 1.5 : 0.25}
          transparent
          opacity={0.85}
        />

        {/* Outer glowing shell mesh */}
        <mesh scale={1.1}>
          <sphereGeometry args={[0.55, 16, 16]} />
          <meshBasicMaterial
            color={skill.color}
            wireframe
            transparent
            opacity={hovered ? 0.3 : 0.08}
          />
        </mesh>

        {/* Float HTML Label */}
        <Html
          position={[0, 0.85, 0]}
          center
          distanceFactor={6}
          className={`pointer-events-none transition-all duration-300 transform select-none ${
            hovered ? 'scale-100 opacity-100' : 'scale-75 opacity-75'
          }`}
        >
          <div
            className="px-3 py-1.5 rounded-lg border text-nowrap font-space flex items-center gap-2 glass-intense text-white shadow-2xl"
            style={{ borderColor: `${skill.color}40` }}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: skill.color, boxShadow: `0 0 8px ${skill.color}` }}
            />
            <span className="text-[11px] font-bold tracking-wide">{skill.name}</span>
            {hovered && (
              <span className="text-[10px] text-sky-400 font-extrabold ml-1">{skill.percentage}%</span>
            )}
          </div>
        </Html>
      </mesh>

      {/* Hover Burst Particles */}
      {hovered && (
        <points ref={particleMeshRef} position={position}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[localParticles.positions, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.08}
            color={skill.color}
            transparent
            opacity={0.8}
            blending={THREE.AdditiveBlending}
          />
        </points>
      )}
    </group>
  );
}

function GalaxyGroup() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (groupRef.current) {
      // Auto orbital rotation
      groupRef.current.rotation.y = time * 0.06;
    }
  });

  // Distribute spheres on Fibonacci Lattice shell
  const spheres = useMemo(() => {
    const list: { skill: Skill; pos: [number, number, number] }[] = [];
    const count = skillsList.length;

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2; // y goes from 1 to -1
      const radius = Math.sqrt(1 - y * y); // radius at y

      const phi = i * 2.399963; // golden angle in radians

      const x = Math.cos(phi) * radius;
      const z = Math.sin(phi) * radius;

      // Scale coordinates to fit galaxy shape (ellipsoidal cluster)
      const scaleX = 4.2;
      const scaleY = 3.0;
      const scaleZ = 4.2;

      list.push({
        skill: skillsList[i],
        pos: [x * scaleX, y * scaleY, z * scaleZ],
      });
    }
    return list;
  }, []);

  return (
    <group ref={groupRef}>
      {spheres.map((s, index) => (
        <SkillSphere key={index} index={index} skill={s.skill} position={s.pos} />
      ))}
    </group>
  );
}

export default function Skills3D() {
  return (
    <section id="skills" className="relative py-24 md:py-32 w-full px-4 md:px-12 lg:px-24 overflow-hidden z-10">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Title */}
        <div className="text-center space-y-3 mb-16 select-none">
          <span className="text-sky-400 font-space tracking-[0.3em] uppercase text-xs md:text-sm font-bold">
            INTERACTIVE 3D PLATFORM
          </span>
          <h2 className="text-4xl md:text-5xl font-sora font-extrabold text-white tracking-tight">
            CORE SKILLS GALAXY
          </h2>
          <p className="text-slate-400 font-inter text-sm max-w-md mx-auto">
            Click and drag to rotate the orbital network. Hover over a skill core to unlock detailed diagnostics.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-sky-400 rounded-full mx-auto border-glow" />
        </div>

        {/* 3D Canvas Container */}
        <div className="w-full max-w-4xl h-[400px] md:h-[600px] rounded-3xl border border-white/5 bg-slate-950/20 glass-intense shadow-2xl relative">
          
          {/* Subtle Ambient Instructions overlay */}
          <div className="absolute top-4 right-4 text-[10px] font-space text-slate-500 uppercase tracking-widest pointer-events-none select-none z-20">
            [ Drag to rotate / Hover to inspect ]
          </div>

          <Canvas
            camera={{ position: [0, 0, 9.5], fov: 60 }}
            dpr={[1, 1.5]}
          >
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1.5} color="#38bdf8" />
            <pointLight position={[-10, -10, -10]} intensity={1} color="#2563eb" />
            
            <GalaxyGroup />
            
            <OrbitControls
              enableZoom={false}
              autoRotate={false}
              enableDamping
              dampingFactor={0.05}
              maxPolarAngle={Math.PI / 1.5}
              minPolarAngle={Math.PI / 3}
            />
          </Canvas>
        </div>

      </div>
    </section>
  );
}
