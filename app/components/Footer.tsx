'use client';

export default function Footer() {
  const year = new Date().getFullYear();

  const links = {
    Product: ['Features', 'How It Works', 'Showcase', 'Pricing'],
    Support: ['Documentation', 'Setup Guide', 'Email Support', 'Change Log'],
    Legal: ['Privacy Policy', 'License Terms', 'Refund Policy', 'EULA'],
    Community: ['GitHub', 'Discord', 'Twitter / X', 'Blog'],
  };

  return (
    <footer style={{
      background: '#0a0a0f',
      borderTop: '0.5px solid rgba(255,255,255,0.05)',
      padding: '60px 24px 32px',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        {/* Top */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '280px repeat(4, 1fr)',
          gap: 40, marginBottom: 48,
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 32, height: 32, border: '1.5px solid #00ff88', borderRadius: 6,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 14, color: '#00ff88', fontWeight: 'bold',
              }}>D</div>
              <span style={{ fontSize: 14, letterSpacing: 3, textTransform: 'uppercase', color: '#00ff88', fontWeight: 'bold' }}>
                DecodeArena
              </span>
            </div>
            <p style={{ fontSize: 13, color: '#444', lineHeight: 1.8, marginBottom: 20 }}>
              The competitive event platform for teams that take their hunts seriously.
              Self-hosted, offline-ready, and battle-tested.
            </p>
            <div style={{ display: 'flex', gap: 8 }}>
              {['GH', 'DC', 'TW'].map(s => (
                <a key={s} href="#" style={{
                  width: 32, height: 32, borderRadius: 6,
                  border: '0.5px solid #222', background: '#111118',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 10, color: '#555', textDecoration: 'none',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(0,255,136,0.4)'; e.currentTarget.style.color = '#00ff88'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#222'; e.currentTarget.style.color = '#555'; }}
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <div style={{ fontSize: 10, letterSpacing: 3, color: '#555', textTransform: 'uppercase', marginBottom: 16 }}>
                {section}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {items.map(item => (
                  <a key={item} href="#" style={{
                    fontSize: 13, color: '#444', textDecoration: 'none', transition: 'color 0.2s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#00ff88')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#444')}
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div style={{ borderTop: '0.5px solid rgba(255,255,255,0.04)', paddingTop: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <span style={{ fontSize: 11, color: '#333', letterSpacing: 1 }}>
              © {year} DecodeArena. All rights reserved.
            </span>
            <span style={{ fontSize: 11, color: '#333', letterSpacing: 1 }}>
              Built with Flask · SQLite · Jinja2 · Deployed on your hardware.
            </span>
            <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#00ff88', display: 'inline-block' }} />
              <span style={{ fontSize: 11, color: '#333', letterSpacing: 1 }}>Self-hosted. Always.</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          footer > div > div:first-child {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 600px) {
          footer > div > div:first-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
