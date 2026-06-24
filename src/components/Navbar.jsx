import React, { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const CURRENCIES = [
  { code: 'USD', symbol: '$', flag: '🇺🇸' },
  { code: 'INR', symbol: '₹', flag: '🇮🇳' },
  { code: 'EUR', symbol: '€', flag: '🇪🇺' },
  { code: 'GBP', symbol: '£', flag: '🇬🇧' },
  { code: 'AED', symbol: 'د.إ', flag: '🇦🇪' },
  { code: 'NGN', symbol: '₦', flag: '🇳🇬' },
  { code: 'ZAR', symbol: 'R', flag: '🇿🇦' },
  { code: 'JPY', symbol: '¥', flag: '🇯🇵' },
  { code: 'CAD', symbol: 'C$', flag: '🇨🇦' },
  { code: 'AUD', symbol: 'A$', flag: '🇦🇺' },
  { code: 'BRL', symbol: 'R$', flag: '🇧🇷' },
  { code: 'SGD', symbol: 'S$', flag: '🇸🇬' },
  { code: 'KRW', symbol: '₩', flag: '🇰🇷' },
  { code: 'SAR', symbol: '﷼', flag: '🇸🇦' },
  { code: 'MXN', symbol: 'MX$', flag: '🇲🇽' },
]

const modules = [
  { name: 'Idea Lab', desc: 'Validate your business idea', icon: '🧠', path: '/idea-lab' },
  { name: 'Build Mode', desc: 'Step-by-step launch checklist', icon: '🏗️', path: '/build-mode' },
  { name: 'Money Hub', desc: 'Invoices, expenses & taxes', icon: '💰', path: '/money-hub' },
  { name: 'Team & Hire', desc: 'Find and manage talent', icon: '👥', path: '/team-hire' },
  { name: 'Growth Engine', desc: 'Content & customer growth', icon: '📈', path: '/growth-engine' },
  { name: 'Founder School', desc: 'Learn as you build', icon: '🎓', path: '/founder-school' },
]

const resources = [
  { name: 'Blog', desc: 'Founder stories & tips', icon: '✍️' },
  { name: 'Playbooks', desc: 'Step-by-step business guides', icon: '📖' },
  { name: 'Community', desc: 'Connect with other founders', icon: '🤝' },
  { name: 'Events', desc: 'Workshops and webinars', icon: '🎤' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [platformOpen, setPlatformOpen] = useState(false)
  const [resourcesOpen, setResourcesOpen] = useState(false)
  const [currencyOpen, setCurrencyOpen] = useState(false)
  const [currency, setCurrency] = useState(CURRENCIES[0])
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setPlatformOpen(false)
    setResourcesOpen(false)
  }, [location])

  const handleCurrency = (c) => {
    setCurrency(c)
    setCurrencyOpen(false)
    localStorage.setItem('fos_currency', JSON.stringify(c))
  }

  useEffect(() => {
    const saved = localStorage.getItem('fos_currency')
    if (saved) setCurrency(JSON.parse(saved))
  }, [])

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        background: scrolled ? 'rgba(255,255,255,0.95)' : 'white',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: '1px solid #E2E8F0',
        boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.06)' : 'none',
        transition: 'all 0.2s',
        height: 72,
        display: 'flex', alignItems: 'center',
      }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 20, color: '#0F172A' }}>
            <span style={{ background: 'linear-gradient(135deg, #2563EB, #F97316)', borderRadius: 8, width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>⚡</span>
            FounderOS
          </Link>

          {/* Desktop Nav */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }} className="desktop-nav">
            {/* Platform dropdown */}
            <div style={{ position: 'relative' }}
              onMouseEnter={() => setPlatformOpen(true)}
              onMouseLeave={() => setPlatformOpen(false)}>
              <button style={{ padding: '8px 16px', background: 'none', color: '#334155', fontWeight: 600, fontSize: 14, display: 'flex', alignItems: 'center', gap: 4, borderRadius: 8, transition: 'background 0.15s' }}
                onMouseEnter={e => e.currentTarget.style.background = '#F1F5F9'}
                onMouseLeave={e => e.currentTarget.style.background = 'none'}>
                Platform <span style={{ fontSize: 10 }}>▼</span>
              </button>
              {platformOpen && (
                <div style={{ position: 'absolute', top: '100%', left: 0, background: 'white', border: '1px solid #E2E8F0', borderRadius: 16, padding: 16, width: 520, boxShadow: '0 16px 48px rgba(0,0,0,0.12)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4, zIndex: 100 }}>
                  {modules.map(m => (
                    <Link key={m.name} to={m.path} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '12px 14px', borderRadius: 10, transition: 'background 0.15s', textDecoration: 'none' }}
                      onMouseEnter={e => e.currentTarget.style.background = '#F8FAFC'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                      <span style={{ fontSize: 22, lineHeight: 1, marginTop: 2 }}>{m.icon}</span>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 14, color: '#0F172A', marginBottom: 2 }}>{m.name}</div>
                        <div style={{ fontSize: 12, color: '#64748B' }}>{m.desc}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Resources dropdown */}
            <div style={{ position: 'relative' }}
              onMouseEnter={() => setResourcesOpen(true)}
              onMouseLeave={() => setResourcesOpen(false)}>
              <button style={{ padding: '8px 16px', background: 'none', color: '#334155', fontWeight: 600, fontSize: 14, display: 'flex', alignItems: 'center', gap: 4, borderRadius: 8 }}
                onMouseEnter={e => e.currentTarget.style.background = '#F1F5F9'}
                onMouseLeave={e => e.currentTarget.style.background = 'none'}>
                Resources <span style={{ fontSize: 10 }}>▼</span>
              </button>
              {resourcesOpen && (
                <div style={{ position: 'absolute', top: '100%', left: 0, background: 'white', border: '1px solid #E2E8F0', borderRadius: 16, padding: 12, width: 280, boxShadow: '0 16px 48px rgba(0,0,0,0.12)', zIndex: 100 }}>
                  {resources.map(r => (
                    <div key={r.name} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', borderRadius: 8, cursor: 'pointer', transition: 'background 0.15s' }}
                      onMouseEnter={e => e.currentTarget.style.background = '#F8FAFC'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                      <span style={{ fontSize: 20 }}>{r.icon}</span>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 14, color: '#0F172A' }}>{r.name}</div>
                        <div style={{ fontSize: 12, color: '#64748B' }}>{r.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Link to="/pricing" style={{ padding: '8px 16px', color: '#334155', fontWeight: 600, fontSize: 14, borderRadius: 8, transition: 'background 0.15s' }}
              onMouseEnter={e => e.currentTarget.style.background = '#F1F5F9'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
              Pricing
            </Link>
          </div>

          {/* Right side */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {/* Currency */}
            <div style={{ position: 'relative' }}>
              <button onClick={() => setCurrencyOpen(!currencyOpen)} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px', border: '1px solid #E2E8F0', borderRadius: 8, background: 'white', fontSize: 13, fontWeight: 600, color: '#334155', cursor: 'pointer' }}>
                {currency.flag} {currency.code} <span style={{ fontSize: 9 }}>▼</span>
              </button>
              {currencyOpen && (
                <div style={{ position: 'absolute', top: '100%', right: 0, background: 'white', border: '1px solid #E2E8F0', borderRadius: 12, padding: 8, width: 180, boxShadow: '0 12px 32px rgba(0,0,0,0.1)', zIndex: 100, maxHeight: 280, overflowY: 'auto' }}>
                  {CURRENCIES.map(c => (
                    <button key={c.code} onClick={() => handleCurrency(c)} style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%', padding: '8px 12px', background: currency.code === c.code ? '#EFF6FF' : 'transparent', border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: 'pointer', color: '#334155', textAlign: 'left' }}>
                      {c.flag} {c.code} <span style={{ color: '#94A3B8', marginLeft: 'auto' }}>{c.symbol}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link to="/auth" style={{ fontSize: 14, fontWeight: 600, color: '#334155', padding: '8px 12px' }}>Log in</Link>
            <Link to="/auth" style={{ background: '#F97316', color: 'white', padding: '10px 20px', borderRadius: 50, fontSize: 14, fontWeight: 700, transition: 'all 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#ea6c10'; e.currentTarget.style.transform = 'translateY(-1px)' }}
              onMouseLeave={e => { e.currentTarget.style.background = '#F97316'; e.currentTarget.style.transform = 'translateY(0)' }}>
              Start Free →
            </Link>

            {/* Hamburger */}
            <button onClick={() => setMobileOpen(!mobileOpen)} className="hamburger" style={{ display: 'none', flexDirection: 'column', gap: 5, padding: 8, background: 'none', border: 'none', cursor: 'pointer' }}>
              <span style={{ width: 22, height: 2, background: '#0F172A', borderRadius: 2, display: 'block' }} />
              <span style={{ width: 22, height: 2, background: '#0F172A', borderRadius: 2, display: 'block' }} />
              <span style={{ width: 22, height: 2, background: '#0F172A', borderRadius: 2, display: 'block' }} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div style={{ position: 'fixed', top: 72, left: 0, right: 0, bottom: 0, background: 'white', zIndex: 999, overflowY: 'auto', padding: 24 }}>
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>Platform</div>
            {modules.map(m => (
              <Link key={m.name} to={m.path} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 0', borderBottom: '1px solid #F1F5F9', textDecoration: 'none' }}>
                <span style={{ fontSize: 24 }}>{m.icon}</span>
                <div>
                  <div style={{ fontWeight: 700, color: '#0F172A' }}>{m.name}</div>
                  <div style={{ fontSize: 13, color: '#64748B' }}>{m.desc}</div>
                </div>
              </Link>
            ))}
          </div>
          <Link to="/pricing" style={{ display: 'block', padding: '14px 0', fontWeight: 600, color: '#334155', borderBottom: '1px solid #F1F5F9' }}>Pricing</Link>
          <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Link to="/auth" className="btn-secondary" style={{ textAlign: 'center', justifyContent: 'center' }}>Log in</Link>
            <Link to="/auth" className="btn-primary" style={{ textAlign: 'center', justifyContent: 'center' }}>Start Free →</Link>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>
    </>
  )
}
