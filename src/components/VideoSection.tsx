'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function VideoSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Parallax Scroll Tracking
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [-150, 150]);
  const videoY = useTransform(scrollYProgress, [0, 1], [-80, 80]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative h-[80vh] md:h-screen w-full flex items-center justify-center overflow-hidden z-10"
    >
      {/* Background Video with Parallax */}
      <motion.div style={{ y: videoY }} className="absolute inset-0 w-full h-[120%] -top-[10%]">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          src="https://player.vimeo.com/external/403732959.sd.mp4?s=d0d3b664db801b7a2d3c52e50529d8b725c8cf32&profile_id=165&oauth2_token_id=57447761"
        />
        {/* Dark overlay with neon blue gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#070b13] via-[#070b13]/80 to-[#070b13]" />
        <div className="absolute inset-0 bg-blue-950/20 mix-blend-overlay" />
      </motion.div>

      {/* Floating Particle overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(56,189,248,0.08)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      {/* Large Typography Content */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 text-center max-w-5xl px-4 flex flex-col items-center gap-6"
      >
        <span className="text-sky-400 font-space tracking-[0.4em] uppercase text-xs md:text-sm font-bold border border-sky-400/30 px-4 py-1.5 rounded-full bg-sky-950/30 backdrop-blur-sm">
          MISSION STATEMENT
        </span>
        <h2 className="text-4xl md:text-7xl lg:text-8xl font-sora font-extrabold text-white tracking-tight uppercase leading-[1.1]">
          I Build Mobile <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-sky-400 to-white text-glow">
            Experiences
          </span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-sky-400 rounded-full border-glow" />
      </motion.div>
    </section>
  );
}
