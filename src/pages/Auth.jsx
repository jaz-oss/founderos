import React, { useState } from 'react'
import { Link } from 'react-router-dom'

// ───── AUTH ─────
export default function Auth() {
  const [tab, setTab] = useState('signup')
  const [form, setForm] = useState({ name: '', email: '', password: '' })

  return (
    <div className="page" style={{ background: 'linear-gradient(135deg, #F8FAFC 0%, #EFF6FF 100%)', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ maxWidth: 480, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: 'Syne', fontWeight: 800, fontSize: 22, color: '#0F172A', marginBottom: 8 }}>
            <span style={{ background: 'linear-gradient(135deg, #2563EB, #F97316)', borderRadius: 8, width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>⚡</span>
            FounderOS
          </Link>
          <p style={{ color: '#64748B', fontSize: 15 }}>{tab === 'signup' ? 'Start building your first income today' : 'Welcome back, founder 👋'}</p>
        </div>

        <div className="card" style={{ padding: 40 }}>
          {/* Tabs */}
          <div style={{ display: 'flex', background: '#F1F5F9', borderRadius: 12, padding: 4, marginBottom: 32 }}>
            {['signup', 'login'].map(t => (
              <button key={t} onClick={() => setTab(t)} style={{ flex: 1, padding: '10px', borderRadius: 10, background: tab === t ? 'white' : 'transparent', border: 'none', fontWeight: 700, fontSize: 14, color: tab === t ? '#0F172A' : '#64748B', transition: 'all 0.2s', boxShadow: tab === t ? '0 2px 8px rgba(0,0,0,0.06)' : 'none' }}>
                {t === 'signup' ? 'Create Account' : 'Log In'}
              </button>
            ))}
          </div>

          {/* Social buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
            {[{ icon: '🔵', label: 'Continue with Google' }, { icon: '⚫', label: 'Continue with Apple' }].map(s => (
              <button key={s.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, padding: '13px', border: '2px solid #E2E8F0', borderRadius: 12, background: 'white', fontWeight: 600, fontSize: 15, color: '#334155', cursor: 'pointer', transition: 'all 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = '#2563EB'}
                onMouseLeave={e => e.currentTarget.style.borderColor = '#E2E8F0'}>
                {s.icon} {s.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
            <div style={{ flex: 1, height: 1, background: '#E2E8F0' }} />
            <span style={{ fontSize: 13, color: '#94A3B8' }}>or continue with email</span>
            <div style={{ flex: 1, height: 1, background: '#E2E8F0' }} />
          </div>

          {tab === 'signup' && (
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input className="form-input" placeholder="Aryan Kumar" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
          )}
          <div className="form-group">
            <label className="form-label">Email</label>
            <input className="form-input" type="email" placeholder="you@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input className="form-input" type="password" placeholder="••••••••" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
          </div>

          <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: 16, padding: '16px', marginTop: 8 }}>
            {tab === 'signup' ? '🚀 Create My Account' : '→ Log In'}
          </button>

          <p style={{ textAlign: 'center', fontSize: 13, color: '#94A3B8', marginTop: 20 }}>
            {tab === 'signup' ? 'By signing up you agree to our ' : 'Forgot your password? '}
            {tab === 'signup' ? <><Link to="/terms" style={{ color: '#2563EB' }}>Terms</Link> and <Link to="/privacy" style={{ color: '#2563EB' }}>Privacy Policy</Link></> : <a href="#" style={{ color: '#2563EB' }}>Reset it</a>}
          </p>
        </div>
      </div>
    </div>
  )
}
