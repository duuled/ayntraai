/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';

export const QuantumBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.28;
    let currentX = targetX;
    let currentY = targetY;

    const handlePointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      el.style.setProperty('--qx', `${currentX}px`);
      el.style.setProperty('--qy', `${currentY}px`);
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#090517]"
      style={
        {
          '--qx': '50vw',
          '--qy': '28vh',
        } as React.CSSProperties
      }
    >
      {/* Minimalist PS2 BIOS architectural grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(167, 139, 250, 0.045) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(167, 139, 250, 0.045) 1px, transparent 1px),
            linear-gradient(to right, rgba(34, 211, 238, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(34, 211, 238, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px, 48px 48px, 192px 192px, 192px 192px',
        }}
      />

      {/* Slow-drifting Cherenkov cyan-blue (#091E2C / #22d3ee) BIOS aura */}
      <div
        className="absolute -top-1/4 -left-1/4 w-[90vw] h-[90vh] rounded-full blur-[120px] opacity-85 animate-ps2-drift-a"
        style={{
          background:
            'radial-gradient(circle at center, rgba(9, 30, 44, 0.95) 0%, rgba(34, 211, 238, 0.14) 40%, transparent 72%)',
        }}
      />

      {/* Slow-drifting bruised twilight purple (#130D1E) BIOS depth */}
      <div
        className="absolute -bottom-1/4 -right-1/4 w-[95vw] h-[95vh] rounded-full blur-[130px] opacity-95 animate-ps2-drift-b"
        style={{
          background:
            'radial-gradient(circle at center, rgba(35, 16, 72, 0.72) 0%, rgba(19, 13, 30, 0.85) 48%, transparent 75%)',
        }}
      />

      {/* Subtle pointer-reactive PS2 crystal glow */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(500px circle at var(--qx) var(--qy), rgba(34, 211, 238, 0.08), rgba(139, 92, 246, 0.08) 45%, transparent 74%)',
        }}
      />

      {/* Deep obsidian purple edge vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 42%, rgba(5, 2, 14, 0.76) 100%)',
        }}
      />
    </div>
  );
};
