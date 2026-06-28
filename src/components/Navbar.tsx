'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Education', href: '#education' },
  { name: 'Projects', href: '#projects' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Roadmap', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 flex justify-center p-4">
        {/* Floating Capsule Nav */}
        <motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className={`flex items-center justify-between px-6 py-3 rounded-full w-full max-w-5xl transition-all duration-300 ${
            scrolled
              ? 'glass-intense shadow-2xl border-white/10'
              : 'bg-transparent border-transparent'
          } border`}
        >
          {/* Logo */}
          <a href="#" className="font-space font-extrabold text-white text-lg tracking-wider cursor-none">
            DEVAN<span className="text-sky-400">.P</span>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                data-cursor="pointer"
                className="text-xs font-space font-medium text-slate-400 hover:text-white transition-colors cursor-none uppercase tracking-wider"
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Contact Button */}
          <div className="hidden md:block">
            <a
              href="#contact"
              data-cursor="magnetic"
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-600 to-sky-400 text-white font-space font-bold text-xs tracking-wider uppercase shadow-md hover:shadow-sky-500/20 transition-all cursor-none"
            >
              Secure Link
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white flex items-center justify-center w-8 h-8 rounded-full bg-slate-900/60 border border-white/5"
          >
            {mobileMenuOpen ? (
              <svg className="w-5 h-5 fill-none stroke-[2]" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5 fill-none stroke-[2]" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            )}
          </button>
        </motion.nav>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-4 top-20 z-40 p-6 rounded-2xl glass-intense border border-white/10 md:hidden flex flex-col gap-4 text-left shadow-2xl"
          >
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-space font-semibold text-slate-300 hover:text-white uppercase tracking-wider py-1 border-b border-white/5"
              >
                {item.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-sky-400 text-white font-space font-bold text-center text-xs tracking-wider uppercase shadow-md"
            >
              Secure Link
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
