'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const features = [
  {
    icon: '⚡',
    title: 'Real-Time Leaderboard',
    desc: 'Live score updates across all teams. Auto-refreshes every 30 seconds. Trail-filtered views for Green, Blue, and Red paths. Podium display for top 3.',
    accent: '#00ff88',
  },
  {
    icon: '🏴',
    title: 'Multi-Trail System',
    desc: 'Run parallel competition paths simultaneously. Each trail has its own puzzles, stages, and hints. Teams only see their own trail — no spoilers.',
    accent: '#4488ff',
  },
  {
    icon: '⏱',
    title: 'Live Event Timer',
    desc: 'Countdown timer with admin start/stop controls. Auto-ends event when time expires. Score multipliers tied to time elapsed for strategic urgency.',
    accent: '#ffd700',
  },
  {
    icon: '🎛',
    title: 'Admin Control Panel',
    desc: 'Full admin dashboard with team management, disqualification, score resets, and live submission logs. Protected by secret key auth.',
    accent: '#ff5555',
  },
  {
    icon: '🔐',
    title: 'Team Auth System',
    desc: 'MD5-hashed passwords, server-side session management. Teams are locked to their trail and stage. Disqualification clears active sessions instantly.',
    accent: '#aa88ff',
  },
  {
    icon: '📊',
    title: 'Smart Scoring Engine',
    desc: 'Time-decay scoring: full points in first 30 mins, 80% → 60% → 50% as time passes. Negative marking deducts 0.1 per wrong answer. Floor at zero.',
    accent: '#00ff88',
  },
  {
    icon: '🏗',
    title: 'Self-Hosted & Offline',
    desc: 'Run entirely on LAN with no cloud dependency. SQLite database. Flask backend. One command to launch. Works at events with no internet access.',
    accent: '#4488ff',
  },
  {
    icon: '🎯',
    title: 'Customizable Puzzles',
    desc: 'Any question type: text, multi-part, cipher, location-based. Attach hints, assign point values per stage. Physical challenge flag (is_physical) for hybrid events.',
    accent: '#ffd700',
  },
  {
    icon: '📱',
    title: 'Mobile-Friendly UI',
    desc: 'Teams can participate from their phones. Sticky navbar, responsive dashboard, large touch-friendly submit button. No app install required.',
    accent: '#ff5555',
  },
];

export default function Features() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="features" style={{ padding: '100px 24px', position: 'relative', overflow: 'hidden' }} ref={ref}>
      {/* Subtle grid bg */}
      <div className="grid-bg" style={{ position: 'absolute', inset: 0, opacity: 0.3 }} />

      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 64 }}
        >
          <span className="section-label">Platform Features</span>
          <h2 style={{
            fontSize: 'clamp(28px, 5vw, 46px)',
            fontFamily: 'Courier New, monospace',
            fontWeight: 'bold', color: '#fff', lineHeight: 1.1,
            marginBottom: 16,
          }}>
            Everything you need to run<br />
            <span style={{ color: '#00ff88' }}>a serious competition.</span>
          </h2>
          <p style={{ fontSize: 14, color: '#666', maxWidth: 500, margin: '0 auto', lineHeight: 1.8 }}>
            Built from real event experience. Every feature earned its place by solving a real problem
            organizers face.
          </p>
        </motion.div>

        {/* Feature grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 16,
        }}>
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              className="feature-card"
              style={{ borderRadius: 12, padding: '24px' }}
            >
              <div style={{
                width: 44, height: 44, borderRadius: 10, marginBottom: 16,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: `${f.accent}12`,
                border: `0.5px solid ${f.accent}30`,
                fontSize: 20,
              }}>
                {f.icon}
              </div>
              <h3 style={{
                fontSize: 13, fontWeight: 'bold', color: '#ddd',
                letterSpacing: 1, marginBottom: 8, textTransform: 'uppercase',
              }}>
                {f.title}
              </h3>
              <p style={{ fontSize: 13, color: '#666', lineHeight: 1.8 }}>
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
          style={{
            marginTop: 48, textAlign: 'center',
            padding: '24px', borderRadius: 12,
            background: 'rgba(0,255,136,0.03)',
            border: '0.5px solid rgba(0,255,136,0.15)',
          }}
        >
          <p style={{ fontSize: 13, color: '#555', letterSpacing: 1 }}>
            Built on{' '}
            <span style={{ color: '#888' }}>Python + Flask + SQLite</span>
            {' '}·{' '}
            <span style={{ color: '#888' }}>Zero cloud dependencies</span>
            {' '}·{' '}
            <span style={{ color: '#888' }}>Runs on any machine</span>
            {' '}·{' '}
            <span style={{ color: '#888' }}>MIT-friendly license</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
