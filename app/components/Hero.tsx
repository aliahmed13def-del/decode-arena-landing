'use client';
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

function GridBackground() {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0 }}>
      {/* Grid */}
      <div className="grid-bg" style={{ position: 'absolute', inset: 0, opacity: 0.6 }} />

      {/* Radial glow */}
      <div style={{
        position: 'absolute', top: '30%', left: '50%', transform: 'translateX(-50%)',
        width: 600, height: 400, borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(0,255,136,0.07) 0%, transparent 70%)',
        filter: 'blur(40px)',
      }} />

      {/* Corner glows */}
      <div style={{
        position: 'absolute', top: 0, right: 0,
        width: 400, height: 400,
        background: 'radial-gradient(circle, rgba(68,136,255,0.05) 0%, transparent 70%)',
      }} />
      <div style={{
        position: 'absolute', bottom: 0, left: 0,
        width: 300, height: 300,
        background: 'radial-gradient(circle, rgba(0,255,136,0.04) 0%, transparent 70%)',
      }} />

      {/* Scan line */}
      <div style={{
        position: 'absolute', left: 0, right: 0, height: 1,
        background: 'linear-gradient(90deg, transparent, rgba(0,255,136,0.2), transparent)',
        animation: 'scan 6s linear infinite',
        zIndex: 1,
      }} />
    </div>
  );
}

function FloatingParticles() {
  const particles = Array.from({ length: 16 }, (_, i) => ({
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 1,
    delay: Math.random() * 4,
    duration: Math.random() * 4 + 4,
  }));

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 1 }}>
      {particles.map((p, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            background: '#00ff88',
            opacity: 0.3,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

function TypewriterText({ text }: { text: string }) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.slice(0, i + 1));
        i++;
      } else {
        setDone(true);
        clearInterval(interval);
      }
    }, 40);
    return () => clearInterval(interval);
  }, [text]);

  return (
    <span style={{ fontFamily: 'Courier New, monospace' }}>
      {displayed}
      {!done && <span style={{ animation: 'blink 1s step-end infinite', color: '#00ff88' }}>|</span>}
    </span>
  );
}

function LiveTimerPreview() {
  const [time, setTime] = useState(7243);

  useEffect(() => {
    const t = setInterval(() => setTime(p => Math.max(0, p - 1)), 1000);
    return () => clearInterval(t);
  }, []);

  const h = Math.floor(time / 3600).toString().padStart(2, '0');
  const m = Math.floor((time % 3600) / 60).toString().padStart(2, '0');
  const s = (time % 60).toString().padStart(2, '0');

  return (
    <span style={{ color: '#00ff88', fontFamily: 'Courier New', letterSpacing: 4, fontSize: 18 }}>
      {h}:{m}:{s}
    </span>
  );
}

export default function Hero() {
  return (
    <section style={{
      position: 'relative', minHeight: '100vh',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      paddingTop: 100, paddingBottom: 80, overflow: 'hidden',
    }}>
      <GridBackground />
      <FloatingParticles />

      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', maxWidth: 900, padding: '0 24px', width: '100%' }}>

        {/* Status pill */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{ marginBottom: 24, display: 'flex', justifyContent: 'center' }}
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(0,255,136,0.08)',
            border: '0.5px solid rgba(0,255,136,0.3)',
            borderRadius: 20, padding: '6px 16px',
            fontSize: 11, letterSpacing: 2, color: '#00ff88',
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#00ff88', display: 'inline-block', animation: 'pulse-glow 2s infinite' }} />
            SELF-HOSTED COMPETITION PLATFORM
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          style={{
            fontSize: 'clamp(36px, 7vw, 76px)',
            fontFamily: 'Courier New, monospace',
            fontWeight: 'bold',
            lineHeight: 1.05,
            letterSpacing: -1,
            marginBottom: 24,
            color: '#fff',
          }}
        >
          Run{' '}
          <span style={{ color: '#00ff88', textShadow: '0 0 30px rgba(0,255,136,0.4)' }}>
            Competitive Events
          </span>
          {' '}That{' '}
          <span style={{ color: '#fff' }}>
            <TypewriterText text="Actually Scale." />
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          style={{
            fontSize: 16, color: '#888', lineHeight: 1.8, maxWidth: 580,
            margin: '0 auto 40px', letterSpacing: 0.5,
          }}
        >
          DecodeArena is a battle-tested platform for puzzle hunts, CTF events, scavenger hunts,
          and team competitions. Real-time leaderboards, multi-trail scoring, live timers — deployed
          on your hardware in minutes.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
          style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 60 }}
        >
          <a href="#pricing" className="btn-primary" style={{ padding: '14px 28px', fontSize: 12 }}>
            Get DecodeArena →
          </a>
          <a href="#showcase" className="btn-outline" style={{ padding: '14px 28px', fontSize: 12 }}>
            See It Live
          </a>
        </motion.div>

        {/* Live preview card */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="terminal-window"
          style={{ maxWidth: 780, margin: '0 auto', textAlign: 'left' }}
        >
          {/* Terminal bar */}
          <div className="terminal-bar">
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#ff5f57' }} />
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#ffbd2e' }} />
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#28c840' }} />
            <span style={{ flex: 1, textAlign: 'center', fontSize: 11, color: '#444', letterSpacing: 2 }}>
              DECODE ARENA — LIVE EVENT
            </span>
          </div>

          {/* Mock dashboard inside terminal */}
          <div style={{ padding: '20px 24px' }}>
            {/* Top row: timer + status */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <div>
                <div style={{ fontSize: 10, color: '#444', letterSpacing: 2, marginBottom: 4 }}>HUNT TIMER</div>
                <LiveTimerPreview />
              </div>
              <div style={{
                display: 'inline-flex', gap: 6, alignItems: 'center',
                background: 'rgba(0,255,136,0.08)', border: '0.5px solid rgba(0,255,136,0.2)',
                borderRadius: 20, padding: '5px 14px',
                fontSize: 11, letterSpacing: 1, color: '#00ff88',
              }}>
                <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#00ff88', display: 'inline-block' }} />
                RUNNING
              </div>
            </div>

            {/* Fake leaderboard rows */}
            <div style={{ borderTop: '0.5px solid rgba(255,255,255,0.06)', paddingTop: 16 }}>
              <div style={{ fontSize: 10, color: '#444', letterSpacing: 2, marginBottom: 12 }}>LIVE LEADERBOARD</div>
              {[
                { rank: 1, name: 'TEAM AXIOM', trail: 'Green', score: 87.5, stage: 8, color: '#00ff88' },
                { rank: 2, name: 'CYBERWOLVES', trail: 'Blue', score: 76.0, stage: 7, color: '#4488ff' },
                { rank: 3, name: 'NULL_POINTERS', trail: 'Red', score: 71.5, stage: 7, color: '#ff5555' },
                { rank: 4, name: 'DELTA_FORCE', trail: 'Green', score: 60.0, stage: 6, color: '#00ff88' },
              ].map(team => (
                <div key={team.rank} style={{
                  display: 'flex', alignItems: 'center', padding: '8px 0',
                  borderBottom: '0.5px solid rgba(255,255,255,0.04)',
                  gap: 12,
                }}>
                  <span style={{ width: 20, fontSize: 12, color: '#444' }}>#{team.rank}</span>
                  <span style={{ flex: 1, fontSize: 12, letterSpacing: 1, color: '#ccc' }}>{team.name}</span>
                  <span style={{
                    fontSize: 9, padding: '2px 8px', borderRadius: 20,
                    background: `${team.color}15`, color: team.color,
                    border: `0.5px solid ${team.color}40`, letterSpacing: 1,
                  }}>{team.trail}</span>
                  <span style={{ fontSize: 11, color: '#555', marginLeft: 8 }}>S{team.stage}</span>
                  <span style={{ fontSize: 13, fontWeight: 'bold', color: '#00ff88', minWidth: 48, textAlign: 'right' }}>
                    {team.score.toFixed(1)}
                  </span>
                </div>
              ))}
            </div>

            {/* Bottom: submission bar */}
            <div style={{ marginTop: 16, display: 'flex', gap: 8, alignItems: 'center' }}>
              <div style={{
                flex: 1, background: '#0a0a0f', border: '0.5px solid #333', borderRadius: 6,
                padding: '8px 12px', fontSize: 12, color: '#555', letterSpacing: 1,
              }}>
                ENTER ANSWER...
              </div>
              <div style={{
                background: '#00ff88', color: '#0a0a0f', borderRadius: 6,
                padding: '8px 16px', fontSize: 11, fontWeight: 'bold', letterSpacing: 2,
                cursor: 'pointer',
              }}>
                SUBMIT
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          style={{
            display: 'flex', justifyContent: 'center', gap: 48,
            marginTop: 48, flexWrap: 'wrap',
          }}
        >
          {[
            { value: '3', unit: 'trails', label: 'Parallel competition paths' },
            { value: '11', unit: 'stages', label: 'Per trail, fully custom' },
            { value: '∞', unit: 'teams', label: 'No team limit' },
            { value: '3h', unit: 'setup', label: 'From zero to live event' },
          ].map(stat => (
            <div key={stat.value} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 28, fontWeight: 'bold', color: '#00ff88', lineHeight: 1 }}>
                {stat.value}<span style={{ fontSize: 14, color: '#555', marginLeft: 4 }}>{stat.unit}</span>
              </div>
              <div style={{ fontSize: 11, color: '#444', letterSpacing: 1, marginTop: 4 }}>{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <style>{`
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 6px rgba(0,255,136,0.4); }
          50% { box-shadow: 0 0 14px rgba(0,255,136,0.8); }
        }
        @keyframes scan {
          0% { top: -2px; }
          100% { top: 100%; }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </section>
  );
}
