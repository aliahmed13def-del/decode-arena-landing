'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function CTABanner() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} style={{
      padding: '80px 24px',
      background: '#0d0d14',
      borderTop: '0.5px solid rgba(0,255,136,0.08)',
      borderBottom: '0.5px solid rgba(0,255,136,0.08)',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Bg glow */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 600, height: 200, borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(0,255,136,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center', position: 'relative' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Icon */}
          <div style={{
            width: 64, height: 64, borderRadius: 16, margin: '0 auto 24px',
            background: 'rgba(0,255,136,0.1)', border: '0.5px solid rgba(0,255,136,0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28,
          }}>
            🏴
          </div>

          <h2 style={{
            fontSize: 'clamp(26px, 5vw, 44px)',
            fontFamily: 'Courier New, monospace',
            fontWeight: 'bold', color: '#fff', lineHeight: 1.1, marginBottom: 16,
          }}>
            Your next event deserves<br />
            <span style={{ color: '#00ff88' }}>better infrastructure.</span>
          </h2>

          <p style={{ fontSize: 14, color: '#666', lineHeight: 1.9, marginBottom: 36, maxWidth: 500, margin: '0 auto 36px' }}>
            Stop hacking together spreadsheets and Discord bots. DecodeArena is purpose-built
            for competitive events — deploy it once and run every future event from the same platform.
          </p>

          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#pricing" className="btn-primary" style={{ padding: '14px 32px', fontSize: 12 }}>
              Get DecodeArena →
            </a>
            <a href="#how-it-works" className="btn-outline" style={{ padding: '14px 32px', fontSize: 12 }}>
              How It Works
            </a>
          </div>

          <p style={{ fontSize: 11, color: '#333', marginTop: 20, letterSpacing: 1 }}>
            14-day money-back guarantee · One-time payment · Self-hosted
          </p>
        </motion.div>
      </div>
    </section>
  );
}
