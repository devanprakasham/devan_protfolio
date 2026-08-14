'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface CounterProps {
  value: number;
  duration?: number;
  suffix?: string;
  decimals?: number;
}

function StatCounter({ value, duration = 1.5, suffix = '', decimals = 0 }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!isInView) return;

    const start = 0;
    const end = value;
    const totalFrames = Math.round(duration * 60);
    let frame = 0;

    const tick = () => {
      frame++;
      const progress = frame / totalFrames;
      // Ease out quad
      const current = start + (end - start) * (progress * (2 - progress));
      setCount(current);

      if (frame < totalFrames) {
        requestAnimationFrame(tick);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(tick);
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="font-space font-extrabold text-white">
      {count.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default function About() {
  const highlights = [
    { name: 'Flutter', color: 'from-sky-400 to-blue-500' },
    { name: 'Swift', color: 'from-orange-500 to-red-500' },
    { name: 'Firebase', color: 'from-yellow-400 to-amber-600' },
    { name: 'REST APIs', color: 'from-emerald-400 to-teal-600' },
    { name: 'Dart', color: 'from-cyan-400 to-blue-600' },
    { name: 'GitHub', color: 'from-slate-400 to-slate-600' },
  ];

  return (
    <section id="about" className="relative py-24 md:py-32 w-full px-4 md:px-12 lg:px-24 overflow-hidden z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column - Summary & Badges */}
        <div className="lg:col-span-7 space-y-8 text-left">
          <div className="space-y-3">
            <span className="text-sky-400 font-space tracking-[0.3em] uppercase text-xs md:text-sm font-bold">
              PROFILE OVERVIEW
            </span>
            <h2 className="text-4xl md:text-5xl font-sora font-extrabold text-white tracking-tight">
              ABOUT DEVAN P
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-sky-400 rounded-full border-glow" />
          </div>

          <p className="text-slate-300 font-inter text-lg leading-relaxed max-w-2xl">
            I am a highly motivated <strong className="text-sky-400 font-semibold">MCA student</strong> at Hindustan College of Engineering and Technology, specializing in mobile engineering and full-stack integration. Passionate about crafting pixel-perfect, hyper-fluid applications in <strong className="text-white">Flutter</strong> and native <strong className="text-white">iOS (Swift)</strong>.
          </p>

          <p className="text-slate-400 font-inter text-base leading-relaxed max-w-2xl">
            My work combines the speed and responsiveness of reactive mobile layouts with clean backend APIs. I focus on high-fidelity user interactions, offline data storage, and efficient database architectures.
          </p>

          {/* Highlight Badges */}
          <div className="space-y-4 pt-4">
            <h3 className="text-sm font-space tracking-[0.2em] text-slate-500 uppercase font-bold">
              CORE SPECIALIZATIONS
            </h3>
            <div className="flex flex-wrap gap-3">
              {highlights.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  className="px-5 py-2.5 rounded-xl border border-white/5 bg-slate-900/30 glass backdrop-blur-md flex items-center gap-2"
                >
                  <span className={`w-2.5 h-2.5 rounded-full bg-gradient-to-r ${skill.color}`} />
                  <span className="text-sm font-space font-medium text-slate-200">{skill.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Stats & Counters */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          
          {/* Stat 1 */}
          <motion.div
            whileHover={{ y: -5 }}
            className="p-6 rounded-2xl border border-white/5 bg-slate-900/30 glass backdrop-blur-md text-left flex flex-col justify-between h-40 group"
          >
            <div className="text-3xl md:text-4xl font-space font-extrabold text-white">
              <StatCounter value={15} suffix="+" />
            </div>
            <div>
              <div className="text-xs font-space tracking-wider text-slate-400 uppercase font-bold group-hover:text-sky-400 transition-colors">
                COMPLETED
              </div>
              <div className="text-sm font-semibold text-slate-200">Mobile Apps / Projects</div>
            </div>
          </motion.div>

          {/* Stat 2 */}
          <motion.div
            whileHover={{ y: -5 }}
            className="p-6 rounded-2xl border border-white/5 bg-slate-900/30 glass backdrop-blur-md text-left flex flex-col justify-between h-40 group"
          >
            <div className="text-3xl md:text-4xl font-space font-extrabold text-white">
              <StatCounter value={8.5} decimals={1} suffix="" />
            </div>
            <div>
              <div className="text-xs font-space tracking-wider text-slate-400 uppercase font-bold group-hover:text-sky-400 transition-colors">
                MCA CGPA
              </div>
              <div className="text-sm font-semibold text-slate-200">Academic Standing</div>
            </div>
          </motion.div>

          {/* Stat 3 */}
          <motion.div
            whileHover={{ y: -5 }}
            className="p-6 rounded-2xl border border-white/5 bg-slate-900/30 glass backdrop-blur-md text-left flex flex-col justify-between h-40 group"
          >
            <div className="text-3xl md:text-4xl font-space font-extrabold text-white">
              <StatCounter value={500} suffix="+" />
            </div>
            <div>
              <div className="text-xs font-space tracking-wider text-slate-400 uppercase font-bold group-hover:text-sky-400 transition-colors">
                COMMITS
              </div>
              <div className="text-sm font-semibold text-slate-200">Git Collaborations</div>
            </div>
          </motion.div>

          {/* Stat 4 */}
          <motion.div
            whileHover={{ y: -5 }}
            className="p-6 rounded-2xl border border-white/5 bg-slate-900/30 glass backdrop-blur-md text-left flex flex-col justify-between h-40 group"
          >
            <div className="text-3xl md:text-4xl font-space font-extrabold text-white">
              <StatCounter value={100} suffix="%" />
            </div>
            <div>
              <div className="text-xs font-space tracking-wider text-slate-400 uppercase font-bold group-hover:text-sky-400 transition-colors">
                PASSION
              </div>
              <div className="text-sm font-semibold text-slate-200">Continuous Growth</div>
            </div>
          </motion.div>

        </div>

      </div>

      {/* Grid pattern background element */}
      <div className="absolute top-[20%] left-0 w-72 h-72 bg-blue-600/5 rounded-full blur-[80px] pointer-events-none -z-10" />
    </section>
  );
}
