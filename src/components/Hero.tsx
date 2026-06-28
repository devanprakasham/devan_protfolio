'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Avatar3D from './Avatar3D';
import Link from 'next/link';

const roles = [
  'Flutter Developer',
  'iOS Developer',
  'Mobile Application Developer'
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentFullText = roles[roleIndex];

    const handleTyping = () => {
      if (!isDeleting) {
        // Typing
        setDisplayText(currentFullText.substring(0, displayText.length + 1));
        setTypingSpeed(100);

        if (displayText === currentFullText) {
          // Finished typing, pause before deleting
          setTypingSpeed(2000);
          setIsDeleting(true);
        }
      } else {
        // Deleting
        setDisplayText(currentFullText.substring(0, displayText.length - 1));
        setTypingSpeed(50);

        if (displayText === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
          setTypingSpeed(500); // pause before starting next word
        }
      }
    };

    timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex, typingSpeed]);

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center pt-24 md:pt-0 overflow-hidden px-4 md:px-12 lg:px-24">
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center z-10">
        
        {/* Left Content */}
        <div className="col-span-1 md:col-span-7 flex flex-col justify-center text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="space-y-4"
          >
            <span className="text-sky-400 font-space tracking-[0.3em] uppercase text-sm md:text-base font-bold">
              HELLO, I'M
            </span>
            <div className="relative inline-block">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-sora font-extrabold text-white tracking-tight">
                DEVAN P
              </h1>
              {/* Animated Underline */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ delay: 0.6, duration: 1, ease: 'easeInOut' }}
                className="h-1.5 md:h-2 bg-gradient-to-r from-blue-600 to-sky-400 rounded-full mt-2 border-glow"
              />
            </div>
            
            {/* Dynamic Typing Title */}
            <div className="h-16 flex items-center">
              <h2 className="text-2xl md:text-4xl font-space font-semibold text-slate-300">
                <span className="text-white">{displayText}</span>
                <span className="animate-pulse text-sky-400 font-bold ml-1">|</span>
              </h2>
            </div>

            <p className="text-slate-400 max-w-lg font-inter text-base md:text-lg leading-relaxed pt-2">
              Building premium mobile architectures and fluid interactive environments. Dedicated to engineering robust iOS and Flutter systems.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-6">
              <a
                href="mailto:devanprakasham@gmail.com"
                data-cursor="magnetic"
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-sky-400 text-white font-space font-bold rounded-xl shadow-lg hover:shadow-sky-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center gap-2"
              >
                <span>Hire Devan</span>
                <svg className="w-4 h-4 fill-none stroke-[2.5] stroke-current" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>

              <a
                href="#projects"
                data-cursor="pointer"
                className="px-8 py-4 border border-slate-700 hover:border-sky-400/50 bg-slate-900/40 text-slate-200 hover:text-white font-space font-bold rounded-xl glass hover:bg-slate-900/60 transition-all duration-300"
              >
                View Projects
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Content - 3D Avatar + Floating glass cards */}
        <div className="col-span-1 md:col-span-5 relative flex items-center justify-center">
          
          {/* Floating code snippets behind the avatar */}
          <div className="absolute inset-0 z-0 opacity-20 pointer-events-none font-mono text-[10px] text-sky-300 space-y-8 select-none p-4">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-10 left-4"
            >
              <pre>{`import SwiftUI\n\nstruct AvatarView: View {\n  var body: some View {\n    Text("Devan")\n  }\n}`}</pre>
            </motion.div>
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute bottom-16 right-4"
            >
              <pre>{`import 'package:flutter/material.dart';\n\nclass DevanApp extends StatelessWidget {\n  Widget build(BuildContext context) => Container();\n}`}</pre>
            </motion.div>
          </div>

          {/* R3F Animated Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 1, ease: 'easeOut' }}
            className="relative z-10 w-full"
          >
            <Avatar3D />
          </motion.div>

          {/* Floating UI cards */}
          {/* Card 1 */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-16 right-0 md:-right-8 p-3 rounded-xl glass border border-white/5 shadow-2xl flex items-center gap-3 z-20 backdrop-blur-md"
          >
            <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 font-bold text-sm">
              F
            </div>
            <div>
              <div className="text-[10px] font-space text-slate-400 uppercase tracking-widest">
                CROSS-PLATFORM
              </div>
              <div className="text-xs font-semibold text-white">Flutter Widgetry</div>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="absolute bottom-16 left-0 md:-left-8 p-3 rounded-xl glass border border-white/5 shadow-2xl flex items-center gap-3 z-20 backdrop-blur-md"
          >
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-sm">
              iOS
            </div>
            <div>
              <div className="text-[10px] font-space text-slate-400 uppercase tracking-widest">
                NATIVE ARCH
              </div>
              <div className="text-xs font-semibold text-white">SwiftUI / Swift</div>
            </div>
          </motion.div>

        </div>

      </div>

      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute top-[30%] right-[10%] w-[300px] h-[300px] bg-sky-400/5 rounded-full blur-[80px] pointer-events-none -z-10" />

      {/* Downward Scrolling Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 select-none">
        <span className="text-[9px] font-space tracking-[0.3em] text-slate-500 uppercase">
          SCROLL TO EXPLORE
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-5 h-9 border border-slate-700 rounded-full flex justify-center p-1"
        >
          <div className="w-1 h-2 bg-sky-400 rounded-full" />
        </motion.div>
      </div>

    </section>
  );
}
