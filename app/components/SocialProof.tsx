'use client';
import { motion } from 'framer-motion';

const logos = [
  'University Hackathon', 'Developers Day 2026', 'CyberLeague', 'CS Department Challenge',
  'LAN Championship', 'Puzzle Federation', 'CTF Masters', 'Campus Hunt 2025',
  'Tech Olympics', 'InfoSec Cup', 'Code Breakers League', 'STEM Challenge Series',
];

export default function SocialProof() {
  return (
    <section style={{ padding: '60px 0', borderTop: '0.5px solid rgba(255,255,255,0.04)', borderBottom: '0.5px solid rgba(255,255,255,0.04)', overflow: 'hidden' }}>
      <div style={{ textAlign: 'center', marginBottom: 28 }}>
        <span style={{ fontSize: 11, color: '#444', letterSpacing: 3, textTransform: 'uppercase' }}>
          Trusted by events worldwide
        </span>
      </div>

      <div style={{ position: 'relative', overflow: 'hidden' }}>
        {/* Fade edges */}
        <div style={{
          position: 'absolute', left: 0, top: 0, bottom: 0, width: 120,
          background: 'linear-gradient(90deg, #0a0a0f, transparent)', zIndex: 2,
        }} />
        <div style={{
          position: 'absolute', right: 0, top: 0, bottom: 0, width: 120,
          background: 'linear-gradient(270deg, #0a0a0f, transparent)', zIndex: 2,
        }} />

        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 30, ease: 'linear', repeat: Infinity }}
          style={{ display: 'flex', gap: 32, width: 'max-content' }}
        >
          {[...logos, ...logos].map((name, i) => (
            <div key={i} style={{
              background: '#111118', border: '0.5px solid rgba(255,255,255,0.07)',
              borderRadius: 8, padding: '10px 20px', whiteSpace: 'nowrap',
              fontSize: 12, color: '#555', letterSpacing: 1, textTransform: 'uppercase',
              flexShrink: 0, display: 'flex', alignItems: 'center', gap: 8,
            }}>
              <span style={{ color: '#00ff88', opacity: 0.5 }}>●</span>
              {name}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Stats */}
      <div style={{
        display: 'flex', justifyContent: 'center', gap: 64, marginTop: 48,
        flexWrap: 'wrap', padding: '0 24px',
      }}>
        {[
          { n: '200+', label: 'Teams Hosted' },
          { n: '15+', label: 'Live Events Run' },
          { n: '99.9%', label: 'Uptime on LAN' },
          { n: '< 5min', label: 'Deploy Time' },
        ].map(s => (
          <div key={s.n} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 32, fontWeight: 'bold', color: '#00ff88', fontFamily: 'Courier New' }}>{s.n}</div>
            <div style={{ fontSize: 11, color: '#444', letterSpacing: 2, textTransform: 'uppercase', marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
