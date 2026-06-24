import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{ background: '#0F172A', color: 'white', padding: '64px 0 32px' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48, marginBottom: 48 }}>
          {/* Brand */}
          <div>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'Syne', fontWeight: 800, fontSize: 20, color: 'white', marginBottom: 16, textDecoration: 'none' }}>
              <span style={{ background: 'linear-gradient(135deg, #2563EB, #F97316)', borderRadius: 8, width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>⚡</span>
              FounderOS
            </Link>
            <p style={{ color: '#64748B', fontSize: 14, lineHeight: 1.7, maxWidth: 260, marginBottom: 20 }}>The all-in-one operating system for Gen Z entrepreneurs. From idea to income.</p>
            <p style={{ color: '#F97316', fontWeight: 700, fontSize: 14, fontStyle: 'italic' }}>"We don't just give you tools. We give you your first income."</p>
          </div>

          {/* Platform */}
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#475569', marginBottom: 20 }}>Platform</div>
            {[
              { label: '🧠 Idea Lab', path: '/idea-lab' },
              { label: '🏗️ Build Mode', path: '/build-mode' },
              { label: '💰 Money Hub', path: '/money-hub' },
              { label: '👥 Team & Hire', path: '/team-hire' },
              { label: '📈 Growth Engine', path: '/growth-engine' },
              { label: '🎓 Founder School', path: '/founder-school' },
            ].map(l => (
              <Link key={l.label} to={l.path} style={{ display: 'block', color: '#94A3B8', fontSize: 14, marginBottom: 10, textDecoration: 'none', transition: 'color 0.15s' }}
                onMouseEnter={e => e.currentTarget.style.color = 'white'}
                onMouseLeave={e => e.currentTarget.style.color = '#94A3B8'}>
                {l.label}
              </Link>
            ))}
          </div>

          {/* Company */}
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#475569', marginBottom: 20 }}>Company</div>
            {['About', 'Blog', 'Careers', 'Press', 'Community', 'Pricing'].map(l => (
              <a key={l} href="#" style={{ display: 'block', color: '#94A3B8', fontSize: 14, marginBottom: 10, textDecoration: 'none', transition: 'color 0.15s' }}
                onMouseEnter={e => e.currentTarget.style.color = 'white'}
                onMouseLeave={e => e.currentTarget.style.color = '#94A3B8'}>
                {l}
              </a>
            ))}
          </div>

          {/* Legal */}
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#475569', marginBottom: 20 }}>Legal</div>
            {[
              { label: 'Privacy Policy', path: '/privacy' },
              { label: 'Terms of Service', path: '/terms' },
              { label: 'Cookie Policy', path: '/privacy' },
            ].map(l => (
              <Link key={l.label} to={l.path} style={{ display: 'block', color: '#94A3B8', fontSize: 14, marginBottom: 10, textDecoration: 'none', transition: 'color 0.15s' }}
                onMouseEnter={e => e.currentTarget.style.color = 'white'}
                onMouseLeave={e => e.currentTarget.style.color = '#94A3B8'}>
                {l.label}
              </Link>
            ))}
            <div style={{ marginTop: 24 }}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#475569', marginBottom: 16 }}>Follow Us</div>
              {['Twitter / X', 'Instagram', 'TikTok', 'LinkedIn'].map(s => (
                <a key={s} href="#" style={{ display: 'block', color: '#94A3B8', fontSize: 14, marginBottom: 10, textDecoration: 'none', transition: 'color 0.15s' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'white'}
                  onMouseLeave={e => e.currentTarget.style.color = '#94A3B8'}>
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #1E293B', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ color: '#475569', fontSize: 13 }}>© 2025 FounderOS Inc. All rights reserved.</p>
          <p style={{ color: '#475569', fontSize: 13 }}>Built for Gen Z founders 🌍 Available in 40+ countries</p>
        </div>
      </div>
    </footer>
  )
}
