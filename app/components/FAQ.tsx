'use client';
import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    q: 'Do I need internet to run DecodeArena?',
    a: 'No. DecodeArena is built for LAN-first deployment. Run it entirely offline — perfect for campus events, corporate offices, or venues without reliable internet. Teams connect to your machine\'s local IP address.',
  },
  {
    q: 'How many teams can I support simultaneously?',
    a: 'The platform has no hard team limit. SQLite handles hundreds of concurrent connections fine for LAN events. For very large events (500+ teams), we recommend running on a dedicated machine with a proper server setup.',
  },
  {
    q: 'Can I customize the puzzles and scoring?',
    a: 'Completely. Puzzles are stored in the SQLite database — each has a question, answer, point value, optional hint, and a physical flag. You define everything. You can run load_data.py scripts to populate stages in bulk.',
  },
  {
    q: 'What tech stack does this run on?',
    a: 'Python 3 + Flask for the backend, SQLite for storage, Jinja2 for templating. No NPM, no Docker required. Runs on any machine with Python installed. Production deployments can use Gunicorn + Nginx.',
  },
  {
    q: 'How does the scoring system work?',
    a: 'Teams earn full points for correct answers in the first 30 minutes. Scores decay to 80% between 30-90 minutes, 60% between 90-150 minutes, and 50% after that. Wrong answers deduct 0.1 points (floored at zero). This creates natural urgency.',
  },
  {
    q: 'Can teams be on different puzzle sets simultaneously?',
    a: 'Yes — that\'s the core feature. Trails (Green, Blue, Red) each have their own independent puzzle sequence. Teams on different trails never see each other\'s questions. Admin can see all trail progress in the dashboard.',
  },
  {
    q: 'What happens if a team needs to be disqualified mid-event?',
    a: 'One click in the Admin Panel. Disqualified teams are immediately logged out and cannot log back in. Their score is preserved in the database for records but they disappear from the live leaderboard.',
  },
  {
    q: 'Is the source code included?',
    a: 'Pro and Enterprise licenses include full Python source code. You can customize the UI, add new routes, change the scoring algorithm, or integrate with other systems. Starter license ships as a ready-to-run package.',
  },
];

function FAQItem({ q, a, i }: { q: string; a: string; i: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: i * 0.05 }}
      style={{
        borderBottom: '0.5px solid rgba(255,255,255,0.06)',
        overflow: 'hidden',
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%', background: 'none', border: 'none', cursor: 'pointer',
          textAlign: 'left', padding: '20px 0',
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16,
        }}
      >
        <span style={{ fontSize: 14, color: open ? '#00ff88' : '#ccc', lineHeight: 1.5, fontFamily: 'Courier New', transition: 'color 0.2s' }}>
          {q}
        </span>
        <span style={{
          color: open ? '#00ff88' : '#444', fontSize: 18, transition: 'all 0.3s',
          transform: open ? 'rotate(45deg)' : 'rotate(0deg)', flexShrink: 0, marginTop: 2,
        }}>
          +
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <p style={{ fontSize: 13, color: '#666', lineHeight: 1.9, paddingBottom: 20 }}>{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="faq" style={{ padding: '100px 24px' }} ref={ref}>
      <div style={{ maxWidth: 760, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          style={{ textAlign: 'center', marginBottom: 64 }}
        >
          <span className="section-label">FAQ</span>
          <h2 style={{
            fontSize: 'clamp(28px, 5vw, 46px)',
            fontFamily: 'Courier New, monospace',
            fontWeight: 'bold', color: '#fff', lineHeight: 1.1, marginBottom: 16,
          }}>
            Questions, answered.
          </h2>
        </motion.div>

        {inView && (
          <div>
            {faqs.map((item, i) => (
              <FAQItem key={i} q={item.q} a={item.a} i={i} />
            ))}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          style={{
            marginTop: 48, textAlign: 'center',
            padding: '28px', borderRadius: 12,
            background: 'rgba(0,255,136,0.04)',
            border: '0.5px solid rgba(0,255,136,0.15)',
          }}
        >
          <p style={{ fontSize: 14, color: '#666', marginBottom: 16 }}>
            Still have questions? We&apos;re happy to help.
          </p>
          <a href="mailto:hello@decodearena.io" className="btn-outline" style={{ padding: '10px 24px', fontSize: 11 }}>
            Contact Support →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
