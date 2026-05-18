'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Features', href: '#features' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Showcase', href: '#showcase' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
        background: scrolled ? 'rgba(10,10,15,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '0.5px solid rgba(0,255,136,0.1)' : '0.5px solid transparent',
        transition: 'all 0.3s',
        padding: '0 24px',
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      {/* Logo */}
      <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
        <div style={{
          width: 32, height: 32, border: '1.5px solid #00ff88',
          borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 14, color: '#00ff88', fontWeight: 'bold',
        }}>
          D
        </div>
        <span style={{ fontSize: 14, letterSpacing: 3, textTransform: 'uppercase', color: '#00ff88', fontWeight: 'bold' }}>
          DecodeArena
        </span>
      </a>

      {/* Desktop links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 32 }} className="hide-mobile">
        {links.map(link => (
          <a key={link.href} href={link.href} style={{
            fontSize: 11, letterSpacing: 2, textTransform: 'uppercase',
            color: '#666', textDecoration: 'none', transition: 'color 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.color = '#00ff88')}
          onMouseLeave={e => (e.currentTarget.style.color = '#666')}>
            {link.label}
          </a>
        ))}
      </div>

      {/* CTA */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <a href="#pricing" className="btn-outline" style={{ padding: '8px 16px', fontSize: 11 }}>
          Get License
        </a>
        <a href="#demo" className="btn-primary" style={{ padding: '8px 16px', fontSize: 11 }}>
          Live Demo →
        </a>
        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, display: 'none' }}
          className="mobile-menu-btn"
          aria-label="Toggle menu"
        >
          <div style={{ width: 20, height: 1.5, background: '#00ff88', marginBottom: 5 }} />
          <div style={{ width: 14, height: 1.5, background: '#00ff88', marginBottom: 5 }} />
          <div style={{ width: 20, height: 1.5, background: '#00ff88' }} />
        </button>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hide-mobile { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            style={{
              position: 'absolute', top: '100%', left: 0, right: 0,
              background: 'rgba(10,10,15,0.98)', borderBottom: '0.5px solid rgba(0,255,136,0.15)',
              padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 16,
            }}
          >
            {links.map(link => (
              <a key={link.href} href={link.href}
                onClick={() => setMenuOpen(false)}
                style={{ fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', color: '#888', textDecoration: 'none' }}>
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
