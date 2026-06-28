'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const loaderRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<SVGSVGElement>(null);
  const percentRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [progress, setProgress] = useState(0);
  const [exploded, setExploded] = useState(false);

  useEffect(() => {
    // Count animation
    const tl = gsap.timeline({
      onComplete: () => {
        setExploded(true);
        triggerExplosion();
      },
    });

    // Simulate loading progress
    const obj = { val: 0 };
    tl.to(obj, {
      val: 100,
      duration: 1.8,
      ease: 'power2.out',
      onUpdate: () => {
        setProgress(Math.floor(obj.val));
      },
    });

    // Logo reveal pulse
    gsap.fromTo(
      logoRef.current,
      { opacity: 0.1, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 1.2, repeat: -1, yoyo: true, ease: 'power1.inOut' }
    );
  }, []);

  const triggerExplosion = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    // Create particles
    const particleCount = 120;
    const particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: string;
      alpha: number;
      decay: number;
    }[] = [];

    const colors = ['#38bdf8', '#2563eb', '#ffffff', '#60a5fa', '#0ea5e9'];

    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 8 + 4; // high speed burst
      particles.push({
        x: centerX,
        y: centerY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: Math.random() * 3 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        decay: Math.random() * 0.02 + 0.015,
      });
    }

    // Particle Animation Loop
    const animateParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let activeParticles = 0;

      particles.forEach((p) => {
        if (p.alpha > 0) {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.05; // gravity pull
          p.alpha -= p.decay;
          activeParticles++;

          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.shadowBlur = 10;
          ctx.shadowColor = p.color;
          ctx.fill();
          ctx.restore();
        }
      });

      if (activeParticles > 0) {
        requestAnimationFrame(animateParticles);
      } else {
        // Once explosion is complete, fade out the loader overlay
        gsap.to(loaderRef.current, {
          opacity: 0,
          duration: 0.6,
          ease: 'power2.inOut',
          onComplete: onComplete,
        });
      }
    };

    // Fade logo and text as explosion starts
    gsap.to([logoRef.current, percentRef.current], {
      opacity: 0,
      scale: 0.5,
      duration: 0.3,
      ease: 'power2.in',
    });

    animateParticles();
  };

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 bg-[#070b13] z-[999999] flex flex-col items-center justify-center overflow-hidden"
    >
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center select-none">
        {/* Animated Cyber Logo SVG */}
        <svg
          ref={logoRef}
          width="120"
          height="120"
          viewBox="0 0 100 100"
          className="mb-8 fill-none stroke-[3] text-sky-400 drop-shadow-[0_0_15px_rgba(56,189,248,0.6)]"
        >
          {/* Hexagonal Outer Frame */}
          <polygon
            points="50,10 85,30 85,70 50,90 15,70 15,30"
            stroke="currentColor"
            strokeDasharray="300"
            strokeDashoffset={300 - (progress / 100) * 300}
            className="transition-all duration-100 ease-out"
          />
          {/* Futuristic inner initials "D" and "P" style mesh */}
          <path
            d="M38,35 L55,35 C62,35 65,39 65,45 C65,51 60,54 53,54 L38,54 Z"
            stroke="#2563eb"
            strokeWidth="2.5"
            strokeDasharray="100"
            strokeDashoffset={100 - (progress / 100) * 100}
          />
          <path
            d="M38,54 L38,70 M48,54 L48,70"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeDasharray="50"
            strokeDashoffset={50 - (progress / 100) * 50}
          />
        </svg>

        {/* Loading percentage with glassmorphic backing */}
        <div
          ref={percentRef}
          className="px-6 py-2 rounded-full border border-sky-400/20 glass text-center flex flex-col items-center backdrop-blur-md"
        >
          <span className="text-[12px] font-space tracking-[0.25em] text-sky-400 font-medium mb-1">
            INITIALIZING MATRIX
          </span>
          <span className="text-3xl font-space font-extrabold text-white tabular-nums tracking-wide">
            {progress}%
          </span>
        </div>
      </div>

      {/* Decorative neon grid lines */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(56,189,248,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(56,189,248,0.1)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
    </div>
  );
}
