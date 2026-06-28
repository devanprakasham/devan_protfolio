'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="relative w-full overflow-hidden bg-[#070b13] border-t border-white/5 pt-16 pb-8 z-10">
      
      {/* SVG Animated Wave Background */}
      <div className="absolute left-0 right-0 bottom-0 pointer-events-none opacity-10 z-0 h-40 select-none">
        <svg
          className="w-full h-full"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="#38bdf8"
            d="M0,96L48,112C96,128,192,160,288,186.7C384,213,480,235,576,218.7C672,203,768,149,864,133.3C960,117,1056,139,1152,149.3C1248,160,1344,160,1392,160L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            className="wave-animation-1"
          />
          <path
            fill="#2563eb"
            d="M0,192L48,181.3C96,171,192,149,288,128C384,107,480,85,576,106.7C672,128,768,192,864,208C960,224,1056,192,1152,165.3C1248,139,1344,117,1392,106.7L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            className="wave-animation-2"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-12 lg:px-24 relative z-10 flex flex-col items-center gap-8">
        
        {/* Back to Top */}
        <motion.button
          onClick={scrollToTop}
          data-cursor="pointer"
          whileHover={{ scale: 1.1, y: -3 }}
          whileTap={{ scale: 0.95 }}
          className="w-12 h-12 rounded-full border border-sky-400/20 bg-slate-900/50 glass flex items-center justify-center text-sky-400 shadow-lg hover:shadow-sky-500/20 transition-all cursor-none"
        >
          <svg className="w-5 h-5 fill-none stroke-[2.5]" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
          </svg>
        </motion.button>

        {/* Footer Top / Grid */}
        <div className="w-full flex flex-col md:flex-row items-center justify-between border-b border-white/5 pb-8 gap-4">
          <div className="text-left">
            <h3 className="font-sora font-extrabold text-white text-lg tracking-wide">
              DEVAN P
            </h3>
            <p className="text-xs font-space text-slate-500 tracking-wider mt-1">
              FLUTTER & iOS ARCHITECT
            </p>
          </div>

          {/* Social Icons Links */}
          <div className="flex gap-6">
            <a
              href="mailto:devanprakasham@gmail.com"
              data-cursor="pointer"
              className="text-slate-400 hover:text-sky-400 transition-colors text-xs font-space font-semibold uppercase tracking-wider"
            >
              Mail
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              data-cursor="pointer"
              className="text-slate-400 hover:text-sky-400 transition-colors text-xs font-space font-semibold uppercase tracking-wider"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              data-cursor="pointer"
              className="text-slate-400 hover:text-sky-400 transition-colors text-xs font-space font-semibold uppercase tracking-wider"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="w-full flex flex-col md:flex-row justify-between items-center text-xs font-space text-slate-500 tracking-wide gap-2">
          <span>
            © {currentYear} DEVAN P. SYSTEM. ALL RIGHTS RESERVED.
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_6px_#10b981] animate-pulse" />
            <span>ALL CHANNELS OPERATIONAL</span>
          </span>
        </div>

      </div>

      <style jsx>{`
        .wave-animation-1 {
          animation: waveMove1 12s linear infinite alternate;
        }
        .wave-animation-2 {
          animation: waveMove2 18s linear infinite alternate;
        }
        @keyframes waveMove1 {
          0% {
            transform: translate(0, 0) scaleY(1);
          }
          100% {
            transform: translate(-100px, 15px) scaleY(1.1);
          }
        }
        @keyframes waveMove2 {
          0% {
            transform: translate(0, 0) scaleY(1);
          }
          100% {
            transform: translate(150px, -10px) scaleY(0.9);
          }
        }
      `}</style>
    </footer>
  );
}
