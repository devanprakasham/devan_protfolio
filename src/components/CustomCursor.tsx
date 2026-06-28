'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const outerCursorRef = useRef<HTMLDivElement>(null);
  const innerCursorRef = useRef<HTMLDivElement>(null);
  const [cursorText, setCursorText] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  useEffect(() => {
    const outer = outerCursorRef.current;
    const inner = innerCursorRef.current;
    if (!outer || !inner) return;

    // Track mouse position
    const mouse = { x: 0, y: 0 };
    const outerPos = { x: 0, y: 0 };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      // Inner dot is instant
      gsap.to(inner, {
        x: mouse.x,
        y: mouse.y,
        duration: 0.1,
        ease: 'power2.out',
      });
    };

    // Outer circle has lag (lerp)
    const tick = () => {
      outerPos.x += (mouse.x - outerPos.x) * 0.15;
      outerPos.y += (mouse.y - outerPos.y) * 0.15;

      if (outer) {
        gsap.set(outer, {
          x: outerPos.x,
          y: outerPos.y,
        });
      }
      requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove);
    const animationFrameId = requestAnimationFrame(tick);

    // Mouse click ripple
    const onMouseDown = (e: MouseEvent) => {
      const newRipple = {
        id: Date.now(),
        x: e.clientX,
        y: e.clientY,
      };
      setRipples((prev) => [...prev, newRipple]);

      // Click scale animation on inner/outer cursors
      gsap.to(inner, { scale: 0.5, duration: 0.1 });
      gsap.to(outer, { scale: 0.8, duration: 0.1 });
    };

    const onMouseUp = () => {
      gsap.to(inner, { scale: 1, duration: 0.15 });
      gsap.to(outer, { scale: 1, duration: 0.15 });
    };

    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);

    // Hover listener for special data tags
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Look for parent elements with cursor interactions as well
      const hoverTarget = target.closest('[data-cursor]');
      if (hoverTarget) {
        const cursorType = hoverTarget.getAttribute('data-cursor');
        const text = hoverTarget.getAttribute('data-cursor-text') || '';

        setIsHovered(true);
        if (cursorType === 'pointer' || cursorType === 'magnetic') {
          gsap.to(outer, {
            width: 50,
            height: 50,
            backgroundColor: 'rgba(56, 189, 248, 0.1)',
            borderColor: '#38bdf8',
            duration: 0.3,
          });
          gsap.to(inner, {
            backgroundColor: '#38bdf8',
            scale: 1.5,
            duration: 0.3,
          });
        } else if (cursorType === 'text') {
          setCursorText(text);
          gsap.to(outer, {
            width: 80,
            height: 80,
            backgroundColor: '#38bdf8',
            borderColor: '#38bdf8',
            duration: 0.3,
          });
          gsap.to(inner, {
            opacity: 0,
            duration: 0.2,
          });
        }
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const hoverTarget = target.closest('[data-cursor]');
      if (hoverTarget) {
        setIsHovered(false);
        setCursorText('');
        gsap.to(outer, {
          width: 32,
          height: 32,
          backgroundColor: 'transparent',
          borderColor: 'rgba(56, 189, 248, 0.5)',
          duration: 0.3,
        });
        gsap.to(inner, {
          backgroundColor: '#38bdf8',
          scale: 1,
          opacity: 1,
          duration: 0.3,
        });
      }
    };

    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Remove ripples after animation completes
  const handleRippleEnd = (id: number) => {
    setRipples((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <>
      {/* Custom Cursor Markup */}
      <div
        ref={outerCursorRef}
        className="fixed top-0 left-0 w-8 h-8 -ml-4 -mt-4 border-2 border-sky-400/50 rounded-full pointer-events-none z-[99999] mix-blend-screen flex items-center justify-center overflow-hidden transition-colors duration-300"
        style={{ transform: 'translate3d(0,0,0)' }}
      >
        {cursorText && (
          <span className="text-[10px] uppercase font-space font-bold text-slate-900 tracking-wider text-center animate-fade-in">
            {cursorText}
          </span>
        )}
      </div>

      <div
        ref={innerCursorRef}
        className="fixed top-0 left-0 w-2.5 h-2.5 -ml-1.25 -mt-1.25 bg-sky-400 rounded-full pointer-events-none z-[99999] transition-transform duration-300"
        style={{ transform: 'translate3d(0,0,0)' }}
      />

      {/* Ripple Clicks */}
      {ripples.map((ripple) => (
        <div
          key={ripple.id}
          className="fixed pointer-events-none z-[99998] rounded-full border border-sky-400/40"
          style={{
            left: ripple.x,
            top: ripple.y,
            transform: 'translate(-50%, -50%)',
            animation: 'cursor-ripple 0.6s cubic-bezier(0.1, 0.8, 0.3, 1) forwards',
          }}
          onAnimationEnd={() => handleRippleEnd(ripple.id)}
        />
      ))}

      <style jsx global>{`
        /* Hide default cursor on desktop devices */
        @media (min-width: 768px) {
          body, a, button, [role="button"], input, textarea, select {
            cursor: none !important;
          }
        }

        @keyframes cursor-ripple {
          0% {
            width: 0px;
            height: 0px;
            opacity: 1;
          }
          100% {
            width: 100px;
            height: 100px;
            opacity: 0;
          }
        }
      `}</style>
    </>
  );
}
