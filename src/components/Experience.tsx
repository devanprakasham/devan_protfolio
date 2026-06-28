'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface RoadmapNode {
  title: string;
  phase: string;
  status: 'completed' | 'active' | 'future';
  description: string;
}

const roadmapData: RoadmapNode[] = [
  {
    title: 'Learning Flutter',
    phase: 'PHASE 01',
    status: 'completed',
    description: 'Mastered declarative UI constructs, widget lifecycle dynamics, state systems (Riverpod, Provider, Bloc), and Dart asynchronous compiler streams.',
  },
  {
    title: 'Building Apps',
    phase: 'PHASE 02',
    status: 'completed',
    description: 'Constructed calendar organizers, budget calculators, and multi-query weather dashboards. Refined offline data caches and JSON interfaces.',
  },
  {
    title: 'Learning Swift',
    phase: 'PHASE 03',
    status: 'completed',
    description: 'Transitioned into native iOS platforms. Mastered SwiftUI declarations, Swift syntax compilers, protocol-oriented architecture, and Apple design schemas.',
  },
  {
    title: 'Learning Firebase',
    phase: 'PHASE 04',
    status: 'active',
    description: 'Integrating real-time sync databases (Firestore), authentication nodes, push notification hubs, and serverless analytics.',
  },
  {
    title: 'Open Source',
    phase: 'PHASE 05',
    status: 'active',
    description: 'Collaborating on public code packages, submitting patches, auditing dependencies, and participating in mobile development communities.',
  },
  {
    title: 'Future Goals',
    phase: 'PHASE 06',
    status: 'future',
    description: 'Targeting CoreML integrations, custom Swift widgets, and high-performance cross-platform system rendering for Web3/VR apps.',
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 md:py-32 w-full px-4 md:px-12 lg:px-24 overflow-hidden z-10">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-20 select-none">
          <span className="text-sky-400 font-space tracking-[0.3em] uppercase text-xs md:text-sm font-bold">
            DEVELOPMENT ROADMAP
          </span>
          <h2 className="text-4xl md:text-5xl font-sora font-extrabold text-white tracking-tight">
            FUTURISTIC EXPERIENCE PATH
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-sky-400 rounded-full mx-auto border-glow" />
        </div>

        {/* Roadmap Nodes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {roadmapData.map((node, index) => {
            const isCompleted = node.status === 'completed';
            const isActive = node.status === 'active';

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="relative p-6 rounded-2xl border bg-slate-900/30 glass backdrop-blur-md text-left flex flex-col justify-between min-h-[220px] transition-all"
                style={{
                  borderColor: isCompleted
                    ? 'rgba(37, 99, 235, 0.25)'
                    : isActive
                    ? 'rgba(56, 189, 248, 0.4)'
                    : 'rgba(255, 255, 255, 0.05)',
                  boxShadow: isActive ? '0 0 15px rgba(56, 189, 248, 0.08)' : 'none',
                }}
              >
                {/* Node Status Indicator Top */}
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] font-space tracking-widest text-slate-500 font-extrabold">
                    {node.phase}
                  </span>
                  
                  {/* Status Badge */}
                  <span
                    className={`px-2.5 py-0.5 rounded text-[8px] font-space font-bold uppercase tracking-wider ${
                      isCompleted
                        ? 'bg-blue-600/10 border border-blue-500/20 text-blue-400'
                        : isActive
                        ? 'bg-sky-400/10 border border-sky-400/30 text-sky-400 animate-pulse'
                        : 'bg-slate-800/20 border border-slate-700/20 text-slate-500'
                    }`}
                  >
                    {node.status}
                  </span>
                </div>

                {/* Content */}
                <div className="space-y-2 mb-2">
                  <h3 className="text-xl font-sora font-extrabold text-white">
                    {node.title}
                  </h3>
                  <p className="text-xs font-inter text-slate-400 leading-relaxed">
                    {node.description}
                  </p>
                </div>

                {/* Bottom Node Linkage Dot */}
                <div className="mt-4 flex items-center gap-2">
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      isCompleted
                        ? 'bg-blue-600'
                        : isActive
                        ? 'bg-sky-400 shadow-[0_0_8px_#38bdf8]'
                        : 'bg-slate-800'
                    }`}
                  />
                  <span className="text-[9px] font-space text-slate-500 font-bold uppercase">
                    {isCompleted ? 'NODE LOCK' : isActive ? 'NODE LIVE' : 'NODE LOCKED'}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
