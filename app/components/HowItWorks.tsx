'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const steps = [
  {
    num: '01',
    title: 'Deploy in Minutes',
    subtitle: 'Setup & Configuration',
    desc: 'Clone the repo, run pip install, add your puzzles to the database via load_data.py, and set your admin key. Launch with python app.py and share your local IP. Your event is live.',
    code: `$ git clone decode-arena
$ pip install flask
$ python load_data.py
$ python app.py
→ Running on http://0.0.0.0:5000`,
    accent: '#00ff88',
    icon: '🚀',
  },
  {
    num: '02',
    title: 'Start the Hunt',
    subtitle: 'Admin Control',
    desc: 'Navigate to /admin?key=YOUR_KEY. Review all registered teams across Green, Blue, and Red trails. Hit "Start Hunt" to kick off the countdown. The timer goes live for every team simultaneously.',
    code: `[ Admin Panel ]
Teams:  12 registered
Status: WAITING

▶ Start Hunt  →  RUNNING
Timer: 03:00:00 ⬇`,
    accent: '#4488ff',
    icon: '🎛',
  },
  {
    num: '03',
    title: 'Teams Compete',
    subtitle: 'Live Competition',
    desc: 'Teams solve puzzles stage by stage. Each correct answer unlocks the next challenge. Wrong answers deduct 0.1 points. The leaderboard updates in real time. Admin can monitor submissions, disqualify teams, and end the event.',
    code: `Team: CYBERWOLVES  [Blue]
Stage 6 of 11 ▓▓▓▓▓▓░░░░░
Score: 52.0 pts

Answer: _________  SUBMIT

✅ Correct! +8.0 pts  
→ Stage 7 unlocked`,
    accent: '#ffd700',
    icon: '🏴',
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="how-it-works" style={{ padding: '100px 24px', background: '#0d0d14', position: 'relative' }} ref={ref}>
      {/* Horizontal grid lines */}
      <div style={{
        position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none',
        backgroundImage: 'linear-gradient(rgba(0,255,136,0.03) 1px, transparent 1px)',
        backgroundSize: '100% 80px',
      }} />

      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          style={{ textAlign: 'center', marginBottom: 72 }}
        >
          <span className="section-label">How It Works</span>
          <h2 style={{
            fontSize: 'clamp(28px, 5vw, 46px)',
            fontFamily: 'Courier New, monospace',
            fontWeight: 'bold', color: '#fff', lineHeight: 1.1, marginBottom: 16,
          }}>
            From zero to live event<br />
            <span style={{ color: '#00ff88' }}>in three steps.</span>
          </h2>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              style={{
                display: 'grid',
                gridTemplateColumns: i % 2 === 0 ? '1fr 1fr' : '1fr 1fr',
                gap: 48, alignItems: 'center',
              }}
            >
              {/* Text side */}
              <div style={{ order: i % 2 === 0 ? 1 : 2 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
                  <span style={{
                    fontSize: 48, fontWeight: 'bold', color: step.accent,
                    opacity: 0.25, fontFamily: 'Courier New',
                    lineHeight: 1,
                  }}>{step.num}</span>
                  <div>
                    <div style={{ fontSize: 10, color: step.accent, letterSpacing: 3, marginBottom: 4 }}>{step.subtitle}</div>
                    <h3 style={{ fontSize: 22, fontWeight: 'bold', color: '#fff', fontFamily: 'Courier New' }}>{step.title}</h3>
                  </div>
                </div>
                <p style={{ fontSize: 14, color: '#666', lineHeight: 1.9 }}>{step.desc}</p>
              </div>

              {/* Terminal card side */}
              <div style={{ order: i % 2 === 0 ? 2 : 1 }}>
                <div className="terminal-window" style={{
                  borderColor: `${step.accent}30`,
                  boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 0 30px ${step.accent}08`,
                }}>
                  <div className="terminal-bar" style={{ borderColor: `${step.accent}15` }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#ff5f57' }} />
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#ffbd2e' }} />
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#28c840' }} />
                    <span style={{ marginLeft: 8, fontSize: 10, color: '#444', letterSpacing: 2 }}>
                      STEP {step.num}
                    </span>
                    <span style={{
                      marginLeft: 'auto', fontSize: 9, padding: '2px 8px',
                      background: `${step.accent}15`, color: step.accent,
                      borderRadius: 20, letterSpacing: 1,
                    }}>{step.icon} {step.subtitle}</span>
                  </div>
                  <div style={{ padding: '20px 20px', fontFamily: 'Courier New', fontSize: 12 }}>
                    {step.code.split('\n').map((line, j) => (
                      <div key={j} style={{
                        color: line.startsWith('→') || line.startsWith('✅') || line.startsWith('Timer')
                          ? step.accent
                          : line.startsWith('$') || line.startsWith('[') || line.startsWith('▶') || line.startsWith('Team')
                          ? '#ccc'
                          : '#555',
                        marginBottom: 4, lineHeight: 1.6,
                      }}>
                        {line || '\u00a0'}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <style>{`
                @media (max-width: 768px) {
                  .step-grid { grid-template-columns: 1fr !important; }
                }
              `}</style>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
