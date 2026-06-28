'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface Certificate {
  title: string;
  provider: string;
  id: string;
  skills: string[];
  color: string;
}

const certsData: Certificate[] = [
  {
    title: 'iOS Mobile Application Development',
    provider: 'Udemy',
    id: 'UD-IOS-2025',
    skills: ['Swift', 'SwiftUI', 'UIKit', 'Xcode Core Data'],
    color: 'from-sky-500 to-blue-600',
  },
  {
    title: 'Web Development Fundamentals',
    provider: 'IBM',
    id: 'IBM-WDF-769',
    skills: ['HTML5', 'CSS3', 'JS ES6', 'Cloud Deployment'],
    color: 'from-blue-600 to-indigo-700',
  },
  {
    title: 'Front End Development',
    provider: 'Great Learning',
    id: 'GL-FED-044',
    skills: ['React', 'CSS Grids', 'Responsive layouts'],
    color: 'from-emerald-400 to-teal-600',
  },
];

function CertCard({ cert }: { cert: Certificate }) {
  return (
    <div className="w-full h-72 [perspective:1000px] cursor-none group">
      
      {/* Rotator container */}
      <div className="relative w-full h-full duration-700 transform-style-3d group-hover:[transform:rotateY(180deg)]">
        
        {/* FRONT SIDE */}
        <div className="absolute inset-0 w-full h-full rounded-2xl p-6 bg-slate-900/30 glass backdrop-blur-md border border-white/5 flex flex-col justify-between backface-hidden z-10">
          <div className="space-y-4 text-left">
            {/* Cert Badge icon */}
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cert.color} flex items-center justify-center text-white font-extrabold text-lg`}>
              C
            </div>
            <div>
              <span className="text-[10px] font-space tracking-wider text-slate-500 uppercase font-bold">
                ISSUED BY {cert.provider}
              </span>
              <h3 className="text-lg md:text-xl font-sora font-extrabold text-white mt-1 leading-snug">
                {cert.title}
              </h3>
            </div>
          </div>

          <div className="flex justify-between items-center text-left">
            <span className="text-[9px] font-space text-sky-400/70 tracking-widest font-bold">
              ID: {cert.id}
            </span>
            <span className="text-[10px] font-space text-slate-400 font-bold hover:text-white transition-colors">
              HOVER TO UNLOCK
            </span>
          </div>
        </div>

        {/* BACK SIDE */}
        <div className="absolute inset-0 w-full h-full rounded-2xl p-6 bg-slate-950/70 border border-sky-400/30 shadow-[0_0_15px_rgba(56,189,248,0.15)] [transform:rotateY(180deg)] backface-hidden flex flex-col justify-between">
          <div className="space-y-4 text-left">
            <div className="flex items-center justify-between">
              <span className="text-sky-400 font-space text-xs font-bold uppercase tracking-wider">
                CERTIFICATE DIAGNOSTIC
              </span>
              <span className="text-[9px] font-space text-slate-500 font-bold">
                100% VERIFIED
              </span>
            </div>
            <p className="text-xs font-inter text-slate-300 leading-relaxed">
              Demonstrates verified capabilities in modern software architecture, production pipelines, testing frameworks, and developer workflows.
            </p>
          </div>

          <div className="space-y-3 text-left">
            <div className="text-[9px] font-space tracking-wider text-slate-500 uppercase font-bold">
              ATTAINED SKILL NODES:
            </div>
            <div className="flex flex-wrap gap-1.5">
              {cert.skills.map((s, idx) => (
                <span
                  key={idx}
                  className="text-[9px] font-space font-extrabold px-2 py-0.5 rounded bg-sky-400/10 border border-sky-400/25 text-sky-300"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24 md:py-32 w-full px-4 md:px-12 lg:px-24 overflow-hidden z-10">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-20 select-none">
          <span className="text-sky-400 font-space tracking-[0.3em] uppercase text-xs md:text-sm font-bold">
            ACCREDITATIONS
          </span>
          <h2 className="text-4xl md:text-5xl font-sora font-extrabold text-white tracking-tight">
            CERTIFICATIONS WALL
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-sky-400 rounded-full mx-auto border-glow" />
        </div>

        {/* Certs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
          {certsData.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <CertCard cert={cert} />
            </motion.div>
          ))}
        </div>

      </div>

      <style jsx global>{`
        /* 3D Transform Utilities */
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
      `}</style>
    </section>
  );
}
