'use client';
import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const useCases = [
  {
    id: 'ctf',
    label: 'CTF / Cyber Events',
    emoji: '🔐',
    headline: 'Run Capture The Flag competitions at LAN scale.',
    desc: 'Cryptography challenges, network puzzles, steganography stages. DecodeArena handles the competition infrastructure — you design the challenges. The multi-trail system lets you separate beginner/advanced groups.',
    trail: 'Green',
    trailColor: '#00ff88',
    stages: ['Binary Decode', 'Caesar Cipher', 'Hex Dump Analysis', 'Network Trace', 'Steganography', 'SQL Injection Sim', 'Protocol Zero'],
  },
  {
    id: 'scavenger',
    label: 'Scavenger Hunts',
    emoji: '🏴',
    headline: 'Physical and digital challenges in one platform.',
    desc: 'Mix real-world clue-finding with digital verification. Teams scan QR codes, find physical locations, and submit answers back to DecodeArena. The is_physical flag marks stages that require leaving the screen.',
    trail: 'Blue',
    trailColor: '#4488ff',
    stages: ['Campus Map Clue', 'Library Archive', 'Outdoor Marker', 'Room 214 Code', 'Lab Access', 'Rooftop Signal', 'Final Decode'],
  },
  {
    id: 'puzzle',
    label: 'Puzzle Tournaments',
    emoji: '🧩',
    headline: 'From uni competitions to corporate team-building.',
    desc: 'Logic puzzles, lateral thinking, riddles, trivia chains. Three parallel trails mean three groups compete simultaneously without spoiling each other. Admin can run post-event replay to audit every submission.',
    trail: 'Red',
    trailColor: '#ff5555',
    stages: ['Word Matrix', 'Sequence Break', 'Logic Grid', 'Pattern Cipher', 'Map Decode', 'Number Station', 'The Protocol'],
  },
  {
    id: 'lan',
    label: 'LAN Tournaments',
    emoji: '🖥',
    headline: 'Works with zero internet. Pure LAN deployment.',
    desc: 'DecodeArena is built for offline-first. No cloud, no SaaS fees, no latency. Host on a laptop, share the IP, and you\'re running. Perfect for events where internet is unavailable or restricted.',
    trail: 'Green',
    trailColor: '#00ff88',
    stages: ['Setup Phase', 'Calibration', 'Team Auth', 'Event Launch', 'Live Scoring', 'Final Stage', 'Results'],
  },
];

export default function Showcase() {
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const uc = useCases[active];

  return (
    <section id="showcase" style={{ padding: '100px 24px' }} ref={ref}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          style={{ textAlign: 'center', marginBottom: 56 }}
        >
          <span className="section-label">Use Cases</span>
          <h2 style={{
            fontSize: 'clamp(28px, 5vw, 46px)',
            fontFamily: 'Courier New, monospace',
            fontWeight: 'bold', color: '#fff', lineHeight: 1.1, marginBottom: 16,
          }}>
            One platform.<br />
            <span style={{ color: '#00ff88' }}>Every kind of event.</span>
          </h2>
        </motion.div>

        {/* Tab selectors */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 36, flexWrap: 'wrap', justifyContent: 'center' }}>
          {useCases.map((uc, i) => (
            <button
              key={uc.id}
              onClick={() => setActive(i)}
              style={{
                background: active === i ? 'rgba(0,255,136,0.1)' : 'transparent',
                border: active === i ? '0.5px solid rgba(0,255,136,0.35)' : '0.5px solid #333',
                color: active === i ? '#00ff88' : '#666',
                borderRadius: 20, padding: '8px 18px',
                fontSize: 11, letterSpacing: 1, textTransform: 'uppercase',
                fontFamily: 'Courier New', cursor: 'pointer', transition: 'all 0.2s',
              }}
            >
              {uc.emoji} {uc.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            style={{
              display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'center',
            }}
          >
            {/* Text */}
            <div>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                background: `${uc.trailColor}12`, border: `0.5px solid ${uc.trailColor}30`,
                borderRadius: 20, padding: '4px 12px', marginBottom: 20,
                fontSize: 10, color: uc.trailColor, letterSpacing: 2,
              }}>
                {uc.emoji} {uc.label}
              </div>
              <h3 style={{
                fontSize: 24, fontWeight: 'bold', color: '#fff',
                fontFamily: 'Courier New', lineHeight: 1.2, marginBottom: 16,
              }}>{uc.headline}</h3>
              <p style={{ fontSize: 14, color: '#666', lineHeight: 1.9, marginBottom: 28 }}>{uc.desc}</p>

              <div style={{ display: 'flex', gap: 16 }}>
                <a href="#pricing" className="btn-primary" style={{ padding: '11px 22px', fontSize: 11 }}>
                  Get Started →
                </a>
              </div>
            </div>

            {/* Mock stage progress */}
            <div className="terminal-window" style={{ borderColor: `${uc.trailColor}25` }}>
              <div className="terminal-bar">
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#ff5f57' }} />
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#ffbd2e' }} />
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#28c840' }} />
                <span style={{ marginLeft: 8, fontSize: 10, color: '#444', letterSpacing: 2 }}>
                  {uc.label.toUpperCase()} — TRAIL VIEW
                </span>
              </div>
              <div style={{ padding: '20px' }}>
                <div style={{ fontSize: 10, color: '#444', letterSpacing: 2, marginBottom: 16 }}>
                  STAGE PROGRESSION — {uc.trail.toUpperCase()} TRAIL
                </div>
                {uc.stages.map((stage, j) => (
                  <motion.div
                    key={stage}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: j * 0.06 }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 12,
                      padding: '8px 0', borderBottom: '0.5px solid rgba(255,255,255,0.04)',
                    }}
                  >
                    <span style={{
                      width: 22, height: 22, borderRadius: '50%',
                      background: j < 4 ? `${uc.trailColor}20` : 'rgba(255,255,255,0.04)',
                      border: j < 4 ? `0.5px solid ${uc.trailColor}50` : '0.5px solid #333',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 9, fontWeight: 'bold',
                      color: j < 4 ? uc.trailColor : '#555',
                      flexShrink: 0,
                    }}>
                      {j < 4 ? '✓' : (j + 1).toString()}
                    </span>
                    <span style={{ fontSize: 12, color: j < 4 ? '#ccc' : '#555', flex: 1 }}>{stage}</span>
                    {j < 4 && (
                      <span style={{ fontSize: 10, color: uc.trailColor }}>
                        +{(10 - j).toFixed(0)}.0 pts
                      </span>
                    )}
                    {j === 4 && (
                      <span style={{ fontSize: 9, color: '#555', border: '0.5px solid #333', borderRadius: 20, padding: '2px 8px' }}>
                        LOCKED
                      </span>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <style>{`
        @media (max-width: 768px) {
          section#showcase > div > div:last-child > div:last-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
