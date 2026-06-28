'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    // Simulate cyber transmission sending
    setTimeout(() => {
      setStatus('success');
      setFormState({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 w-full px-4 md:px-12 lg:px-24 overflow-hidden z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Info & Socials */}
        <div className="lg:col-span-5 space-y-8 text-left">
          <div className="space-y-3">
            <span className="text-sky-400 font-space tracking-[0.3em] uppercase text-xs md:text-sm font-bold">
              GET IN TOUCH
            </span>
            <h2 className="text-4xl md:text-5xl font-sora font-extrabold text-white tracking-tight">
              SECURE CONNECT
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-sky-400 rounded-full border-glow" />
          </div>

          <p className="text-slate-400 font-inter text-base leading-relaxed">
            Submit a diagnostic transmission or query. Direct pathways are also open via phone or secure mail protocols.
          </p>

          {/* Contact Details Cards */}
          <div className="space-y-4">
            
            {/* Email Card */}
            <div className="p-4 rounded-xl border border-white/5 bg-slate-900/20 glass flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-sky-500/10 border border-sky-500/25 flex items-center justify-center text-sky-400 font-bold text-sm">
                @
              </div>
              <div className="text-left">
                <div className="text-[10px] font-space text-slate-500 uppercase font-bold tracking-wider">
                  SECURE EMAIL
                </div>
                <a
                  href="mailto:devanprakasham@gmail.com"
                  data-cursor="pointer"
                  className="text-sm font-semibold text-slate-200 hover:text-sky-400 transition-colors"
                >
                  devanprakasham@gmail.com
                </a>
              </div>
            </div>

            {/* Phone Card */}
            <div className="p-4 rounded-xl border border-white/5 bg-slate-900/20 glass flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/25 flex items-center justify-center text-blue-400 font-bold text-sm">
                #
              </div>
              <div className="text-left">
                <div className="text-[10px] font-space text-slate-500 uppercase font-bold tracking-wider">
                  COM LINE
                </div>
                <a
                  href="tel:+919443755871"
                  data-cursor="pointer"
                  className="text-sm font-semibold text-slate-200 hover:text-blue-400 transition-colors"
                >
                  +91-9443755871
                </a>
              </div>
            </div>

          </div>

          {/* Magnetic Social Buttons */}
          <div className="space-y-3">
            <div className="text-[10px] font-space tracking-wider text-slate-500 uppercase font-bold">
              EXTERNAL COLLABORATIONS
            </div>
            <div className="flex gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                data-cursor="magnetic"
                className="px-5 py-2.5 rounded-xl border border-slate-700 hover:border-sky-400/50 bg-slate-900/40 text-slate-200 font-space font-bold glass transition-all"
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                data-cursor="magnetic"
                className="px-5 py-2.5 rounded-xl border border-slate-700 hover:border-blue-500/50 bg-slate-900/40 text-slate-200 font-space font-bold glass transition-all"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 rounded-3xl border border-white/5 bg-slate-900/30 glass-intense backdrop-blur-md relative"
          >
            <form onSubmit={handleSubmit} className="space-y-6 text-left">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-space tracking-wider text-slate-400 font-bold uppercase">
                    Your Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    required
                    value={formState.name}
                    onChange={handleChange}
                    placeholder="Enter moniker"
                    className="h-12 border-white/5 bg-slate-950/40 text-white rounded-xl focus:border-sky-400/50 placeholder:text-slate-600 focus:ring-0 focus:ring-offset-0"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-space tracking-wider text-slate-400 font-bold uppercase">
                    Your Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="Enter network node"
                    className="h-12 border-white/5 bg-slate-950/40 text-white rounded-xl focus:border-sky-400/50 placeholder:text-slate-600 focus:ring-0 focus:ring-offset-0"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-2">
                <label htmlFor="subject" className="text-xs font-space tracking-wider text-slate-400 font-bold uppercase">
                  Subject Protocol
                </label>
                <Input
                  id="subject"
                  name="subject"
                  required
                  value={formState.subject}
                  onChange={handleChange}
                  placeholder="Transmission subject"
                  className="h-12 border-white/5 bg-slate-950/40 text-white rounded-xl focus:border-sky-400/50 placeholder:text-slate-600 focus:ring-0 focus:ring-offset-0"
                />
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-space tracking-wider text-slate-400 font-bold uppercase">
                  Secure Message Payload
                </label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formState.message}
                  onChange={handleChange}
                  placeholder="Inject transmission data here..."
                  className="border-white/5 bg-slate-950/40 text-white rounded-xl focus:border-sky-400/50 placeholder:text-slate-600 focus:ring-0 focus:ring-offset-0 resize-none"
                />
              </div>

              {/* Send Button */}
              <div className="flex justify-end pt-2">
                <Button
                  type="submit"
                  disabled={status !== 'idle'}
                  data-cursor="pointer"
                  className="h-12 px-8 rounded-xl bg-gradient-to-r from-blue-600 to-sky-400 text-white font-space font-bold hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:scale-100"
                >
                  {status === 'idle' && 'TRANSMIT MESSAGE'}
                  {status === 'sending' && 'CONNECTING ENCRYPTED PIPE...'}
                  {status === 'success' && 'TRANSMISSION COMPLETE'}
                </Button>
              </div>

            </form>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
