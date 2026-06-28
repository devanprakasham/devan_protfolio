'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  grade: string;
  details: string;
}

const educationData: EducationItem[] = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Hindustan College of Engineering and Technology',
    duration: '2025 - 2027',
    grade: 'CGPA 8.5',
    details: 'Focused on advanced algorithms, software engineering, databases, cross-platform mobile development (Flutter), and iOS system designs.',
  },
  {
    degree: 'B.Sc Geology',
    institution: 'Undergraduate University Study',
    duration: '2019 - 2022',
    grade: 'CGPA 7.0',
    details: 'Developed analytical skills, structured research methodologies, geological field studies, and logic modeling, which formed a transition into structured software engineering architectures.',
  },
];

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll inside the timeline container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  // Grow glowing line based on scroll progression
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={containerRef} id="education" className="relative py-24 md:py-32 w-full px-4 md:px-12 lg:px-24 overflow-hidden z-10">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-20 select-none">
          <span className="text-sky-400 font-space tracking-[0.3em] uppercase text-xs md:text-sm font-bold">
            ACADEMIC PROGRESSION
          </span>
          <h2 className="text-4xl md:text-5xl font-sora font-extrabold text-white tracking-tight">
            EDUCATION PATHWAY
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-sky-400 rounded-full mx-auto border-glow" />
        </div>

        {/* Timeline Path container */}
        <div className="relative w-full flex flex-col items-center">
          
          {/* Central Track Line (Background Grey) */}
          <div className="absolute top-0 bottom-0 w-0.5 bg-slate-800 rounded-full left-4 md:left-1/2 md:-translate-x-1/2" />

          {/* Central Track Line (Glowing Cyan fill on scroll) */}
          <motion.div
            style={{ scaleY, transformOrigin: 'top' }}
            className="absolute top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 to-sky-400 rounded-full left-4 md:left-1/2 md:-translate-x-1/2 shadow-[0_0_10px_#38bdf8]"
          />

          {/* Milestones */}
          <div className="space-y-12 w-full">
            {educationData.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  className="relative w-full flex flex-col md:flex-row md:justify-between items-start md:items-center"
                >
                  {/* Glowing timeline node dot */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-slate-900 border-2 border-sky-400 shadow-[0_0_8px_#38bdf8] z-20 flex items-center justify-center">
                    <motion.div
                      whileInView={{ scale: [1, 1.5, 1] }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
                      className="w-1.5 h-1.5 rounded-full bg-sky-400"
                    />
                  </div>

                  {/* Left column (Visible on desktop) */}
                  <div className={`w-full md:w-[45%] ${isEven ? 'md:order-1' : 'md:order-2 md:text-right'} pl-12 md:pl-0`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-100px' }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                      className="p-6 rounded-2xl border border-white/5 bg-slate-900/20 glass backdrop-blur-md relative"
                    >
                      {/* Year Indicator Badge */}
                      <span className="inline-block px-3 py-1 rounded-full text-[10px] font-space font-bold tracking-wider bg-sky-500/10 border border-sky-500/20 text-sky-400 mb-3">
                        {item.duration}
                      </span>
                      
                      <h3 className="text-xl font-sora font-extrabold text-white">
                        {item.degree}
                      </h3>

                      <h4 className="text-sm font-space font-semibold text-slate-300 mt-1">
                        {item.institution}
                      </h4>

                      <div className="mt-3 flex items-center gap-2">
                        <span className="text-[10px] font-space tracking-wider text-slate-500 uppercase font-bold">
                          ACADEMIC SCORE:
                        </span>
                        <span className="text-xs font-space font-extrabold text-sky-400 border border-sky-400/20 px-2 py-0.5 rounded-lg bg-sky-400/5">
                          {item.grade}
                        </span>
                      </div>

                      <p className="text-xs font-inter text-slate-400 leading-relaxed mt-4">
                        {item.details}
                      </p>

                      {/* Small arrow indicator */}
                      <div
                        className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent ${
                          isEven
                            ? 'right-full border-r-[10px] border-r-slate-900/20'
                            : 'left-full border-l-[10px] border-l-slate-900/20'
                        }`}
                      />
                    </motion.div>
                  </div>

                  {/* Empty matching spacer column */}
                  <div className={`hidden md:block w-[45%] ${isEven ? 'order-2' : 'order-1'}`} />

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
