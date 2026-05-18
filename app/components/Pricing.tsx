'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const features = [
  'Full source code',
  'Unlimited events & competitions',
  'Unlimited teams & participants',
  'Real-time leaderboard',
  'Admin dashboard',
  'Customizable puzzle trails',
  'Self-hosted deployment',
  'Lifetime updates',
  'Email support',
];

export default function Pricing() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="pricing"
      ref={ref}
      className="relative overflow-hidden"
      style={{ padding: '100px 24px', background: '#0d0d14' }}
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,255,136,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,136,0.03) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Ambient glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 600,
          height: 600,
          background: 'radial-gradient(circle, rgba(0,255,136,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="relative" style={{ maxWidth: 680, margin: '0 auto' }}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 56 }}
        >
          <span className="section-label">Pricing</span>
          <h2
            style={{
              fontSize: 'clamp(26px, 5vw, 44px)',
              fontFamily: 'Courier New, monospace',
              fontWeight: 'bold',
              color: '#fff',
              lineHeight: 1.15,
              marginBottom: 16,
            }}
          >
            Simple pricing.<br />
            <span style={{ color: '#00ff88' }} className="glow-text">
              No subscriptions. Ever.
            </span>
          </h2>
          <p style={{ fontSize: 14, color: '#555566', lineHeight: 1.8 }}>
            Own your deployment. Run it your way.
          </p>
        </motion.div>

        {/* Single pricing card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="pricing-card featured scanline"
          style={{
            borderRadius: 20,
            padding: 'clamp(28px, 5vw, 48px)',
            position: 'relative',
            overflow: 'hidden',
            border: '1px solid rgba(0,255,136,0.2)',
            boxShadow:
              '0 0 60px rgba(0,255,136,0.08), 0 40px 80px rgba(0,0,0,0.5), inset 0 0 40px rgba(0,255,136,0.02)',
          }}
        >
          {/* Top accent line */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 2,
              background: 'linear-gradient(90deg, transparent, #00ff88, transparent)',
            }}
          />

          {/* Corner accents */}
          <div style={{ position: 'absolute', top: 12, left: 12, width: 16, height: 16, borderTop: '1px solid rgba(0,255,136,0.4)', borderLeft: '1px solid rgba(0,255,136,0.4)' }} />
          <div style={{ position: 'absolute', top: 12, right: 12, width: 16, height: 16, borderTop: '1px solid rgba(0,255,136,0.4)', borderRight: '1px solid rgba(0,255,136,0.4)' }} />
          <div style={{ position: 'absolute', bottom: 12, left: 12, width: 16, height: 16, borderBottom: '1px solid rgba(0,255,136,0.4)', borderLeft: '1px solid rgba(0,255,136,0.4)' }} />
          <div style={{ position: 'absolute', bottom: 12, right: 12, width: 16, height: 16, borderBottom: '1px solid rgba(0,255,136,0.4)', borderRight: '1px solid rgba(0,255,136,0.4)' }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
            {/* Headline + subtext */}
            <div style={{ textAlign: 'center' }}>
              <h3
                style={{
                  fontSize: 'clamp(18px, 3vw, 24px)',
                  fontFamily: 'Courier New, monospace',
                  fontWeight: 'bold',
                  color: '#fff',
                  lineHeight: 1.3,
                  marginBottom: 10,
                }}
              >
                One License.{' '}
                <span style={{ color: '#00ff88' }}>Unlimited Possibilities.</span>
              </h3>
              <p
                style={{
                  fontSize: 'clamp(12px, 2vw, 14px)',
                  color: '#555566',
                  lineHeight: 1.7,
                  maxWidth: 420,
                  margin: '0 auto',
                }}
              >
                Pay once and run unlimited competitive events on your own server.
              </p>
            </div>

            <div style={{ height: 1, background: 'linear-gradient(90deg, transparent, rgba(0,255,136,0.15), transparent)' }} />

            {/* Price */}
            <div style={{ textAlign: 'center' }}>
              <div style={{ display: 'inline-flex', alignItems: 'baseline', gap: 4, marginBottom: 8 }}>
                <span
                  style={{
                    fontSize: 'clamp(52px, 10vw, 84px)',
                    fontWeight: 'bold',
                    fontFamily: 'Courier New, monospace',
                    color: '#00ff88',
                    lineHeight: 1,
                    textShadow: '0 0 30px rgba(0,255,136,0.4)',
                  }}
                >
                  $59.99
                </span>
              </div>
              <div>
                <span
                  style={{
                    fontSize: 10,
                    letterSpacing: 4,
                    textTransform: 'uppercase',
                    color: '#555566',
                    display: 'block',
                  }}
                >
                  One-Time Payment
                </span>
              </div>
            </div>

            <div style={{ height: 1, background: 'linear-gradient(90deg, transparent, rgba(0,255,136,0.15), transparent)' }} />

            {/* Features — 2-col grid on wider screens */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '12px 28px',
              }}
            >
              {features.map((f, i) => (
                <motion.div
                  key={f}
                  initial={{ opacity: 0, x: -10 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.06 }}
                  style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}
                >
                  <span
                    style={{
                      color: '#00ff88',
                      fontSize: 13,
                      lineHeight: 1.5,
                      flexShrink: 0,
                      textShadow: '0 0 8px rgba(0,255,136,0.5)',
                    }}
                  >
                    ✓
                  </span>
                  <span style={{ fontSize: 'clamp(12px, 2vw, 13px)', color: '#aaaaaa', lineHeight: 1.5 }}>
                    {f}
                  </span>
                </motion.div>
              ))}
            </div>

            <div style={{ height: 1, background: 'linear-gradient(90deg, transparent, rgba(0,255,136,0.15), transparent)' }} />

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.75 }}
              style={{ textAlign: 'center' }}
            >
              <a
                href="https://aliwave361.gumroad.com/l/teyhi"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  padding: 'clamp(14px, 2.5vw, 18px) clamp(28px, 6vw, 48px)',
                  fontSize: 'clamp(11px, 2vw, 13px)',
                  letterSpacing: 3,
                  borderRadius: 10,
                  width: '100%',
                  maxWidth: 420,
                  boxShadow: '0 0 30px rgba(0,255,136,0.25), 0 8px 24px rgba(0,0,0,0.4)',
                }}
              >
                <span>⚡</span>
                GET LICENSE NOW
              </a>

              <p style={{ marginTop: 14, fontSize: 11, color: '#333344', letterSpacing: 1 }}>
                14-day money-back guarantee &nbsp;·&nbsp; Prices in USD
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
