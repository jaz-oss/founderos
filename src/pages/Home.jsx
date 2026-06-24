import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const modules = [
  { icon: '🧠', name: 'Idea Lab', desc: 'Validate your business idea with real market data before spending a single dollar.', path: '/idea-lab', color: '#EFF6FF', accent: '#2563EB' },
  { icon: '🏗️', name: 'Build Mode', desc: 'Follow a step-by-step launch checklist — from legal setup to first sale.', path: '/build-mode', color: '#FFF7ED', accent: '#F97316' },
  { icon: '💰', name: 'Money Hub', desc: 'Send invoices, track expenses, and stay tax-ready — all in one place.', path: '/money-hub', color: '#ECFDF5', accent: '#10B981' },
  { icon: '👥', name: 'Team & Hire', desc: 'Find talented freelancers and manage your growing team with ease.', path: '/team-hire', color: '#F5F3FF', accent: '#7C3AED' },
  { icon: '📈', name: 'Growth Engine', desc: 'Get more customers with AI-powered content, email, and analytics.', path: '/growth-engine', color: '#FFF1F2', accent: '#E11D48' },
  { icon: '🎓', name: 'Founder School', desc: 'Learn exactly what you need, exactly when you need it — from real founders.', path: '/founder-school', color: '#FFFBEB', accent: '#D97706' },
]

const testimonials = [
  { name: 'Priya S.', role: 'UX Designer, Bangalore', avatar: '👩🏽', quote: 'I validated my idea on a Sunday. By Wednesday I had my first client. FounderOS is genuinely insane.', metric: '₹80k first month' },
  { name: 'Kwame A.', role: 'Creative Director, Accra', avatar: '👨🏿', quote: 'Founder School made me 3x my rates. Best $19 I ever spent. I stopped underselling myself completely.', metric: '3x revenue' },
  { name: 'Sofia M.', role: 'E-commerce Founder, London', avatar: '👩🏻', quote: 'Finally an app that doesn\'t talk to me like I\'m a 45-year-old accountant. Built for us, fr.', metric: '£4k/month' },
  { name: 'Aryan K.', role: 'Sneaker Reseller, Delhi', avatar: '👨🏽', quote: 'Made my first ₹1 lakh online in 4 months. My parents finally stopped asking me to get a job 😂', metric: '₹1L in 4 months' },
]

const stats = [
  { value: '12,000+', label: 'Founders' },
  { value: '4.9★', label: 'Rating' },
  { value: '$2M+', label: 'Revenue Generated' },
  { value: '40+', label: 'Countries' },
]

export default function Home() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setCount(c => (c + 1) % testimonials.length), 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="page" style={{ paddingTop: 72 }}>

      {/* Hero */}
      <section style={{ padding: '80px 0 64px', background: 'linear-gradient(160deg, #fff 0%, #EFF6FF 50%, #FFF7ED 100%)', position: 'relative', overflow: 'hidden' }}>
        {/* Dot bg */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, #cbd5e1 1px, transparent 1px)', backgroundSize: '28px 28px', opacity: 0.4 }} />
        {/* Blobs */}
        <div style={{ position: 'absolute', top: -80, right: -80, width: 400, height: 400, background: 'radial-gradient(circle, rgba(37,99,235,0.08) 0%, transparent 70%)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: -60, left: -60, width: 300, height: 300, background: 'radial-gradient(circle, rgba(249,115,22,0.08) 0%, transparent 70%)', borderRadius: '50%' }} />

        <div className="container" style={{ position: 'relative', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'white', border: '1px solid #E2E8F0', borderRadius: 50, padding: '8px 20px', fontSize: 13, fontWeight: 600, color: '#334155', marginBottom: 40, boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
            🚀 <span style={{ color: '#2563EB' }}>12,000+ founders</span> already building →
          </div>

          <h1 style={{ fontSize: 'clamp(40px, 6vw, 76px)', fontWeight: 800, lineHeight: 1.05, marginBottom: 24, letterSpacing: '-0.02em' }}>
            The Operating System<br />
            <span style={{ background: 'linear-gradient(135deg, #2563EB, #F97316)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              for Gen Z Entrepreneurs
            </span>
          </h1>

          <p style={{ fontSize: 'clamp(16px, 2vw, 20px)', color: '#64748B', maxWidth: 560, margin: '0 auto 40px', lineHeight: 1.7 }}>
            Go from idea to profitable business in one platform.<br />
            No more tab chaos. No MBA required.
          </p>

          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 64 }}>
            <Link to="/auth" className="btn-primary" style={{ fontSize: 16, padding: '16px 36px' }}>Start for Free →</Link>
            <Link to="/idea-lab" className="btn-secondary" style={{ fontSize: 16, padding: '16px 36px' }}>▶ See how it works</Link>
          </div>

          {/* Stats row */}
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            {stats.map(s => (
              <div key={s.label} style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: 50, padding: '10px 24px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', display: 'flex', gap: 8, alignItems: 'center' }}>
                <span style={{ fontWeight: 800, fontSize: 16, color: '#0F172A' }}>{s.value}</span>
                <span style={{ fontSize: 13, color: '#64748B' }}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem section */}
      <section className="section section-alt">
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="section-label">The Problem</div>
          <h2 className="section-title">Stop duct-taping 10 apps together</h2>
          <p className="section-sub" style={{ margin: '0 auto 48px' }}>You're using Notion, QuickBooks, Canva, Fiverr, Stripe, ChatGPT, Mailchimp, and still falling behind. There's a better way.</p>

          <div style={{ display: 'flex', gap: 24, alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', marginBottom: 48 }}>
            {['Notion', 'QuickBooks', 'Canva', 'Fiverr', 'Stripe', 'Mailchimp'].map(app => (
              <div key={app} style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: 12, padding: '10px 20px', fontSize: 14, fontWeight: 600, color: '#64748B', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>{app}</div>
            ))}
          </div>

          <div style={{ fontSize: 28, marginBottom: 16 }}>↓</div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, background: 'linear-gradient(135deg, #2563EB, #F97316)', borderRadius: 16, padding: '16px 32px', color: 'white', fontWeight: 800, fontSize: 20 }}>
            ⚡ FounderOS — One platform for everything
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <div className="section-label">The Platform</div>
            <h2 className="section-title">Everything you need to build, launch & scale</h2>
          </div>
          <div className="grid-3">
            {modules.map(m => (
              <Link key={m.name} to={m.path} style={{ textDecoration: 'none' }}>
                <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: 20, padding: 32, transition: 'all 0.2s', cursor: 'pointer', height: '100%' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 16px 48px rgba(0,0,0,0.1)'; e.currentTarget.style.borderColor = m.accent }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = '#E2E8F0' }}>
                  <div style={{ width: 56, height: 56, background: m.color, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, marginBottom: 20 }}>{m.icon}</div>
                  <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 10, color: '#0F172A' }}>{m.name}</h3>
                  <p style={{ color: '#64748B', fontSize: 14, lineHeight: 1.6, marginBottom: 20 }}>{m.desc}</p>
                  <span style={{ color: m.accent, fontWeight: 700, fontSize: 14 }}>Explore →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How users make money */}
      <section className="section section-alt">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>
            <div>
              <div className="section-label">The Promise</div>
              <h2 className="section-title">We don't just give you tools.<br />We give you your <span style={{ color: '#F97316' }}>first income.</span></h2>
              <p style={{ color: '#64748B', fontSize: 16, lineHeight: 1.7, marginBottom: 32 }}>Most tools help businesses that already exist. FounderOS helps people <strong>become</strong> business owners — then helps them grow.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {['Validate your idea before wasting money', 'Launch faster with guided checklists', 'Get paid through professional invoicing', 'Grow your audience with AI content tools', 'Learn skills that directly increase your income'].map(item => (
                  <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 24, height: 24, background: '#ECFDF5', borderRadius: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, color: '#10B981', flexShrink: 0 }}>✓</div>
                    <span style={{ fontSize: 15, color: '#334155', fontWeight: 500 }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {[
                { name: 'Aryan K.', city: 'Delhi 🇮🇳', income: '₹5L/mo', time: '8 months', color: '#EFF6FF' },
                { name: 'Sofia M.', city: 'London 🇬🇧', income: '£4k/mo', time: '5 months', color: '#FFF7ED' },
                { name: 'Amara L.', city: 'Lagos 🇳🇬', income: '₦800k/mo', time: '6 months', color: '#ECFDF5' },
                { name: 'Kwame A.', city: 'Accra 🇬🇭', income: '$8k/mo', time: '7 months', color: '#F5F3FF' },
              ].map(f => (
                <div key={f.name} style={{ background: f.color, borderRadius: 16, padding: 24, border: '1px solid #E2E8F0' }}>
                  <div style={{ fontSize: 24, fontWeight: 900, color: '#0F172A', marginBottom: 4 }}>{f.income}</div>
                  <div style={{ fontSize: 13, color: '#64748B', marginBottom: 12 }}>in {f.time}</div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: '#334155' }}>{f.name}</div>
                  <div style={{ fontSize: 12, color: '#94A3B8' }}>{f.city}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="section-label">Social Proof</div>
          <h2 className="section-title" style={{ marginBottom: 48 }}>Founders who made their first income</h2>
          <div className="grid-2" style={{ maxWidth: 900, margin: '0 auto' }}>
            {testimonials.map((t, i) => (
              <div key={i} className="card" style={{ textAlign: 'left', transition: 'all 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.1)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '' }}>
                <div style={{ fontSize: 24, marginBottom: 16 }}>"</div>
                <p style={{ color: '#334155', fontSize: 15, lineHeight: 1.7, marginBottom: 20 }}>{t.quote}</p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 28 }}>{t.avatar}</span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14 }}>{t.name}</div>
                      <div style={{ fontSize: 12, color: '#94A3B8' }}>{t.role}</div>
                    </div>
                  </div>
                  <div style={{ background: '#ECFDF5', color: '#10B981', padding: '6px 14px', borderRadius: 50, fontSize: 12, fontWeight: 700 }}>{t.metric}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 0', background: 'linear-gradient(135deg, #0F172A 0%, #1E3A8A 100%)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -100, right: -100, width: 400, height: 400, background: 'radial-gradient(circle, rgba(249,115,22,0.15) 0%, transparent 70%)', borderRadius: '50%' }} />
        <div className="container" style={{ textAlign: 'center', position: 'relative' }}>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', color: 'white', marginBottom: 16, fontWeight: 800 }}>Your empire starts today.</h2>
          <p style={{ color: '#94A3B8', fontSize: 17, marginBottom: 40 }}>Join 12,000+ Gen Z founders already building their first income.</p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/auth" className="btn-primary" style={{ fontSize: 16, padding: '16px 36px' }}>Start Building Free →</Link>
            <Link to="/pricing" style={{ color: 'white', border: '2px solid rgba(255,255,255,0.2)', padding: '16px 36px', borderRadius: 50, fontWeight: 600, fontSize: 16, transition: 'all 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'white'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'}>
              See Pricing
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
