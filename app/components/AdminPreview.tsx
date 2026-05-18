'use client';
import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

function AdminMock() {
  const [time, setTime] = useState(6540);
  const [submissions, setSubmissions] = useState([
    { team: 'AXIOM', trail: 'Green', answer: 'PROTOCOL', stage: 7, ok: true },
    { team: 'CYBERWOLVES', trail: 'Blue', answer: 'DELTA42', stage: 6, ok: false },
    { team: 'NULL_PTR', trail: 'Red', answer: 'SHADOWGATE', stage: 6, ok: true },
    { team: 'DELTA_FORCE', trail: 'Green', answer: 'ALPHA', stage: 5, ok: false },
  ]);

  useEffect(() => {
    const t = setInterval(() => setTime(p => Math.max(0, p - 1)), 1000);
    return () => clearInterval(t);
  }, []);

  const h = Math.floor(time / 3600).toString().padStart(2, '0');
  const m = Math.floor((time % 3600) / 60).toString().padStart(2, '0');
  const s = (time % 60).toString().padStart(2, '0');

  return (
    <div className="terminal-window" style={{ fontSize: 12 }}>
      {/* Bar */}
      <div className="terminal-bar">
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#ff5f57' }} />
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#ffbd2e' }} />
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#28c840' }} />
        <span style={{ marginLeft: 8, fontSize: 10, color: '#444', letterSpacing: 2 }}>⚙ ADMIN PANEL</span>
        <span style={{ marginLeft: 'auto', fontSize: 10, color: '#ff5555', letterSpacing: 1 }}>admin2026 🔐</span>
      </div>

      <div style={{ padding: '16px 20px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, borderBottom: '0.5px solid rgba(255,255,255,0.05)' }}>
        {/* Timer */}
        <div style={{ background: '#0d0d14', borderRadius: 8, padding: 14 }}>
          <div style={{ fontSize: 9, color: '#444', letterSpacing: 2, marginBottom: 8 }}>HUNT TIMER</div>
          <div style={{ fontSize: 28, fontWeight: 'bold', color: '#00ff88', letterSpacing: 4, marginBottom: 8 }}>
            {h}:{m}:{s}
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <div style={{ background: 'rgba(255,85,85,0.1)', color: '#ff5555', border: '0.5px solid rgba(255,85,85,0.3)', borderRadius: 6, padding: '5px 10px', fontSize: 10, letterSpacing: 1 }}>
              ⏹ End
            </div>
            <div style={{ background: 'rgba(255,255,255,0.04)', color: '#555', border: '0.5px solid #333', borderRadius: 6, padding: '5px 10px', fontSize: 10, letterSpacing: 1 }}>
              ↺ Reset
            </div>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {[
            { n: '12', l: 'Teams' },
            { n: '9', l: 'Active' },
            { n: '47', l: 'Submissions' },
            { n: '31', l: 'Correct' },
          ].map(s => (
            <div key={s.l} style={{ background: '#0d0d14', borderRadius: 8, padding: '10px 12px' }}>
              <div style={{ fontSize: 20, fontWeight: 'bold', color: '#00ff88' }}>{s.n}</div>
              <div style={{ fontSize: 9, color: '#444', letterSpacing: 1 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Teams table */}
      <div style={{ padding: '12px 20px 0' }}>
        <div style={{ fontSize: 9, color: '#444', letterSpacing: 2, marginBottom: 10 }}>LIVE TEAM STATUS</div>
        {[
          { name: 'TEAM AXIOM', trail: 'Green', score: 87.5, stage: 8 },
          { name: 'CYBERWOLVES', trail: 'Blue', score: 76.0, stage: 7 },
          { name: 'NULL_POINTERS', trail: 'Red', score: 71.5, stage: 7 },
        ].map((t, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', padding: '8px 0', borderBottom: '0.5px solid rgba(255,255,255,0.04)', gap: 8 }}>
            <span style={{ fontSize: 11, color: '#444', width: 20 }}>#{i + 1}</span>
            <span style={{ flex: 1, fontSize: 11, color: '#ccc', letterSpacing: 1 }}>{t.name}</span>
            <span style={{
              fontSize: 9, padding: '1px 6px', borderRadius: 20, letterSpacing: 1,
              color: t.trail === 'Green' ? '#00ff88' : t.trail === 'Blue' ? '#4488ff' : '#ff5555',
              background: t.trail === 'Green' ? 'rgba(0,255,136,0.1)' : t.trail === 'Blue' ? 'rgba(68,136,255,0.1)' : 'rgba(255,85,85,0.1)',
            }}>{t.trail}</span>
            <span style={{ fontSize: 10, color: '#555', width: 32, textAlign: 'right' }}>S{t.stage}</span>
            <span style={{ fontSize: 12, fontWeight: 'bold', color: '#00ff88', width: 48, textAlign: 'right' }}>{t.score.toFixed(1)}</span>
            <div style={{ display: 'flex', gap: 4 }}>
              <button style={{ background: 'rgba(255,85,85,0.1)', color: '#ff5555', border: 'none', borderRadius: 4, padding: '3px 7px', fontSize: 9, cursor: 'pointer' }}>DQ</button>
              <button style={{ background: 'rgba(255,255,255,0.04)', color: '#555', border: 'none', borderRadius: 4, padding: '3px 7px', fontSize: 9, cursor: 'pointer' }}>Reset</button>
            </div>
          </div>
        ))}
      </div>

      {/* Recent submissions */}
      <div style={{ padding: '12px 20px 16px' }}>
        <div style={{ fontSize: 9, color: '#444', letterSpacing: 2, marginBottom: 10 }}>RECENT SUBMISSIONS</div>
        {submissions.map((s, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 0', borderBottom: '0.5px solid rgba(255,255,255,0.03)' }}>
            <span style={{ fontSize: 11, color: '#555', flex: 1 }}>{s.answer}</span>
            <span style={{ fontSize: 10, color: '#666' }}>{s.team}</span>
            <span style={{ fontSize: 9, color: '#444' }}>S{s.stage}</span>
            <span style={{ fontSize: 10, fontWeight: 'bold', letterSpacing: 1, color: s.ok ? '#00ff88' : '#ff5555' }}>
              {s.ok ? 'CORRECT' : 'WRONG'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AdminPreview() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="demo" style={{ padding: '100px 24px', background: '#0d0d14', position: 'relative', overflow: 'hidden' }} ref={ref}>
      <div className="grid-bg" style={{ position: 'absolute', inset: 0, opacity: 0.2 }} />

      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Admin Dashboard</span>
          <h2 style={{
            fontSize: 'clamp(26px, 4vw, 42px)',
            fontFamily: 'Courier New, monospace',
            fontWeight: 'bold', color: '#fff', lineHeight: 1.1, marginBottom: 20,
          }}>
            You see everything.<br />
            <span style={{ color: '#00ff88' }}>In real time.</span>
          </h2>
          <p style={{ fontSize: 14, color: '#666', lineHeight: 1.9, marginBottom: 28 }}>
            The Admin Panel gives you complete visibility: live submission feed, team standings,
            timer controls, and one-click disqualification. Protected by a secret key — teams never
            see this view.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              { icon: '⚡', text: 'Live submission log — every answer, every team, real time' },
              { icon: '🎛', text: 'Start, pause, reset, or end the event from one button' },
              { icon: '🚫', text: 'Disqualify teams instantly — they\'re logged out immediately' },
              { icon: '↺', text: 'Reset individual teams or all teams for a fresh run' },
            ].map(item => (
              <div key={item.text} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <span style={{ fontSize: 16, flexShrink: 0 }}>{item.icon}</span>
                <span style={{ fontSize: 13, color: '#666', lineHeight: 1.6 }}>{item.text}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Admin mock */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{ animation: 'float 6s ease-in-out infinite' }}
        >
          <AdminMock />
        </motion.div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @media (max-width: 768px) {
          section#demo > div > div {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
