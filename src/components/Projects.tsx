'use client';

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface Project {
  title: string;
  category: string;
  tech: string[];
  features: string[];
  gradient: string;
  details: string;
}

const projectsData: Project[] = [
  {
    title: 'Travel Itinerary Planner',
    category: 'WEB APPLICATION',
    tech: ['HTML', 'CSS', 'JavaScript'],
    features: ['Destination planning algorithms', 'Real-time budget tracking charts', 'Interactive timeline scheduling', 'Fully responsive cyber layouts'],
    gradient: 'from-blue-600 via-sky-400 to-emerald-500',
    details: 'A clean front-end application built to optimize travel scheduling. Coordinates routes, logs expenditures, and structures calendar slots on an interactive dashboard.',
  },
  {
    title: 'Weather Forecast App',
    category: 'MOBILE APPLICATION',
    tech: ['Flutter', 'Dart', 'REST API', 'OpenWeather API'],
    features: ['Live location weather synchronization', 'Dynamic query search matrix', 'Diagnostics: Humidity, Wind, Temp', 'Glassmorphism interface cards'],
    gradient: 'from-indigo-600 via-sky-400 to-purple-500',
    details: 'A cross-platform mobile app that queries weather stations in real-time. Features interactive gauges, localized searches, and animated fluid state icons based on meteorology.',
  },
];

// Interactive 3D Card Tilt Component
function TiltCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glowX, setGlowX] = useState(50);
  const [glowY, setGlowY] = useState(50);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Calculate mouse position relative to card center (-0.5 to 0.5)
    const mouseX = (e.clientX - rect.left) / width - 0.5;
    const mouseY = (e.clientY - rect.top) / height - 0.5;

    // Calculate rotations (max 15 degrees tilt)
    setRotateX(-mouseY * 15);
    setRotateY(mouseX * 15);

    // Calculate glowing spotlight position (percentage)
    setGlowX(((e.clientX - rect.left) / width) * 100);
    setGlowY(((e.clientY - rect.top) / height) * 100);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-full min-h-[460px] rounded-3xl p-8 border border-white/5 bg-slate-900/30 glass backdrop-blur-md transition-all duration-200 ease-out select-none"
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Background Interactive Glow layer */}
      <div
        className="absolute inset-0 rounded-3xl opacity-15 group-hover:opacity-30 pointer-events-none transition-opacity duration-300 z-0"
        style={{
          background: `radial-gradient(circle 200px at ${glowX}% ${glowY}%, rgba(56, 189, 248, 0.4), transparent)`,
        }}
      />

      <div className="relative z-10 h-full flex flex-col justify-between" style={{ transform: 'translateZ(30px)' }}>
        
        {/* Top Content */}
        <div className="space-y-4 text-left">
          <span className="text-[10px] font-space tracking-[0.25em] text-sky-400 font-bold uppercase">
            {project.category}
          </span>
          <h3 className="text-2xl md:text-3xl font-sora font-extrabold text-white leading-tight">
            {project.title}
          </h3>
          <p className="text-xs font-inter text-slate-400 leading-relaxed">
            {project.details}
          </p>

          {/* Tech Badges */}
          <div className="flex flex-wrap gap-2 pt-2">
            {project.tech.map((t, i) => (
              <span
                key={i}
                className="text-[9px] font-space font-extrabold px-2.5 py-1 rounded-md bg-slate-950/60 border border-white/5 text-slate-300"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Middle - Interactive Features List */}
        <div className="space-y-2 pt-6 text-left" style={{ transform: 'translateZ(50px)' }}>
          <div className="text-[10px] font-space tracking-wider text-slate-500 uppercase font-bold">
            FEATURES DIAGNOSTICS:
          </div>
          <ul className="space-y-1.5">
            {project.features.map((feature, idx) => (
              <li key={idx} className="flex items-center gap-2 text-xs font-inter text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shadow-[0_0_6px_#38bdf8]" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom - Dynamic Decorative Ribbon */}
        <div className="pt-8 flex justify-between items-center" style={{ transform: 'translateZ(20px)' }}>
          <div className="flex items-center gap-2 text-xs font-space font-bold text-sky-400 group cursor-none">
            <span>EXPLORE SPEC</span>
            <svg className="w-4 h-4 fill-none stroke-[2] stroke-current transition-transform group-hover:translate-x-1.5" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>
          {/* Animated Glowing Gradient strip */}
          <div className={`w-16 h-1 rounded-full bg-gradient-to-r ${project.gradient} border-glow`} />
        </div>

      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-32 w-full px-4 md:px-12 lg:px-24 overflow-hidden z-10">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Section Title */}
        <div className="text-center space-y-3 mb-20 select-none">
          <span className="text-sky-400 font-space tracking-[0.3em] uppercase text-xs md:text-sm font-bold">
            ENGINEERING LOGS
          </span>
          <h2 className="text-4xl md:text-5xl font-sora font-extrabold text-white tracking-tight">
            FEATURED PROJECTS
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-sky-400 rounded-full mx-auto border-glow" />
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
          {projectsData.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="group"
            >
              <TiltCard project={project} />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
