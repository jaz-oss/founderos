import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const CURRENCIES = [
  { code: 'USD', symbol: '$', flag: '🇺🇸', rate: 1 },
  { code: 'INR', symbol: '₹', flag: '🇮🇳', rate: 83.5 },
  { code: 'EUR', symbol: '€', flag: '🇪🇺', rate: 0.92 },
  { code: 'GBP', symbol: '£', flag: '🇬🇧', rate: 0.79 },
  { code: 'AED', symbol: 'د.إ', flag: '🇦🇪', rate: 3.67 },
  { code: 'NGN', symbol: '₦', flag: '🇳🇬', rate: 1580 },
  { code: 'ZAR', symbol: 'R', flag: '🇿🇦', rate: 18.6 },
  { code: 'JPY', symbol: '¥', flag: '🇯🇵', rate: 149 },
  { code: 'CAD', symbol: 'C$', flag: '🇨🇦', rate: 1.36 },
  { code: 'AUD', symbol: 'A$', flag: '🇦🇺', rate: 1.53 },
  { code: 'BRL', symbol: 'R$', flag: '🇧🇷', rate: 4.97 },
  { code: 'SGD', symbol: 'S$', flag: '🇸🇬', rate: 1.34 },
  { code: 'KRW', symbol: '₩', flag: '🇰🇷', rate: 1330 },
  { code: 'SAR', symbol: '﷼', flag: '🇸🇦', rate: 3.75 },
  { code: 'MXN', symbol: 'MX$', flag: '🇲🇽', rate: 17.1 },
]

const PLANS = [
  {
    name: 'Free', priceUSD: 0, color: '#64748B', bg: '#F8FAFC',
    desc: 'Perfect to get started',
    features: ['Idea Lab (3 validations/mo)', 'Build Mode checklist', 'Basic Money Hub', '1 team member', 'Community access', 'Sage AI (10 msgs/day)'],
    cta: 'Start Free', ctaStyle: 'secondary',
  },
  {
    name: 'Pro', priceUSD: 19, color: '#2563EB', bg: '#EFF6FF', popular: true,
    desc: 'For serious founders',
    features: ['Unlimited Idea Lab', 'Full Build Mode', 'Full Money Hub + Invoicing', 'Up to 5 team members', 'Growth Engine', 'Founder School (all courses)', 'Sage AI (unlimited)', 'Priority support'],
    cta: 'Start Pro', ctaStyle: 'primary',
  },
  {
    name: 'Scale', priceUSD: 49, color: '#F97316', bg: '#FFF7ED',
    desc: 'For growing businesses',
    features: ['Everything in Pro', 'Unlimited team members', 'Advanced analytics', 'Mentor marketplace access', 'Investor radar', 'Custom integrations', 'Dedicated account manager', 'Revenue share insights'],
    cta: 'Start Scale', ctaStyle: 'orange',
  },
]

function fmt(usd, currency) {
  const val = usd * currency.rate
  if (val === 0) return 'Free'
  if (val >= 1000) return `${currency.symbol}${Math.round(val).toLocaleString()}`
  return `${currency.symbol}${val.toFixed(val < 10 ? 2 : 0)}`
}

export default function Pricing() {
  const [currency, setCurrency] = useState(CURRENCIES[0])
  const [annual, setAnnual] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('fos_currency')
    if (saved) {
      const c = JSON.parse(saved)
      const found = CURRENCIES.find(x => x.code === c.code)
      if (found) setCurrency(found)
    }
  }, [])

  const discount = annual ? 0.8 : 1

  return (
    <div className="page">
      <div className="page-hero" style={{ textAlign: 'center' }}>
        <div className="container">
          <div className="badge" style={{ marginBottom: 16, margin: '0 auto 16px' }}>💳 Pricing</div>
          <h1>Simple, Transparent Pricing</h1>
          <p style={{ margin: '0 auto' }}>Start free. Upgrade when you're ready. No hidden fees, ever.</p>
        </div>
      </div>

      <div className="section">
        <div className="container">
          {/* Controls */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, marginBottom: 48, flexWrap: 'wrap' }}>
            {/* Annual toggle */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: !annual ? '#0F172A' : '#94A3B8' }}>Monthly</span>
              <div onClick={() => setAnnual(!annual)} style={{ width: 44, height: 24, background: annual ? '#2563EB' : '#E2E8F0', borderRadius: 50, cursor: 'pointer', position: 'relative', transition: 'background 0.2s' }}>
                <div style={{ width: 18, height: 18, background: 'white', borderRadius: 50, position: 'absolute', top: 3, left: annual ? 23 : 3, transition: 'left 0.2s', boxShadow: '0 1px 4px rgba(0,0,0,0.2)' }} />
              </div>
              <span style={{ fontSize: 14, fontWeight: 600, color: annual ? '#0F172A' : '#94A3B8' }}>Annual <span style={{ background: '#ECFDF5', color: '#10B981', padding: '2px 8px', borderRadius: 50, fontSize: 12 }}>Save 20%</span></span>
            </div>

            {/* Currency */}
            <select value={currency.code} onChange={e => { const c = CURRENCIES.find(x => x.code === e.target.value); setCurrency(c); localStorage.setItem('fos_currency', JSON.stringify(c)) }}
              style={{ padding: '8px 16px', border: '2px solid #E2E8F0', borderRadius: 10, fontSize: 14, fontWeight: 600, background: 'white', cursor: 'pointer', color: '#334155' }}>
              {CURRENCIES.map(c => <option key={c.code} value={c.code}>{c.flag} {c.code} ({c.symbol})</option>)}
            </select>
          </div>

          {/* Plans */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24, maxWidth: 1000, margin: '0 auto 64px', alignItems: 'start' }}>
            {PLANS.map(plan => (
              <div key={plan.name} style={{ background: plan.popular ? plan.color : 'white', border: plan.popular ? `2px solid ${plan.color}` : '2px solid #E2E8F0', borderRadius: 20, padding: 32, position: 'relative', transform: plan.popular ? 'scale(1.04)' : 'none', boxShadow: plan.popular ? '0 20px 60px rgba(37,99,235,0.15)' : 'none', color: plan.popular ? 'white' : '#0F172A' }}>
                {plan.popular && <div style={{ position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)', background: '#F97316', color: 'white', padding: '6px 20px', borderRadius: 50, fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap' }}>⭐ Most Popular</div>}
                <h3 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4, color: plan.popular ? 'white' : '#0F172A' }}>{plan.name}</h3>
                <p style={{ fontSize: 13, color: plan.popular ? 'rgba(255,255,255,0.75)' : '#64748B', marginBottom: 20 }}>{plan.desc}</p>
                <div style={{ marginBottom: 24 }}>
                  <span style={{ fontSize: 44, fontWeight: 900, color: plan.popular ? 'white' : plan.color }}>{fmt(plan.priceUSD * discount, currency)}</span>
                  {plan.priceUSD > 0 && <span style={{ fontSize: 14, color: plan.popular ? 'rgba(255,255,255,0.6)' : '#94A3B8' }}>/mo</span>}
                </div>
                <Link to="/auth" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', padding: '14px', borderRadius: 50, fontWeight: 700, fontSize: 15, background: plan.popular ? 'white' : plan.priceUSD === 0 ? 'transparent' : plan.color === '#2563EB' ? '#2563EB' : '#F97316', color: plan.popular ? plan.color : plan.priceUSD === 0 ? '#334155' : 'white', border: plan.priceUSD === 0 ? '2px solid #E2E8F0' : 'none', marginBottom: 24, transition: 'all 0.2s', textDecoration: 'none' }}>
                  {plan.cta} →
                </Link>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {plan.features.map(f => (
                    <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14 }}>
                      <span style={{ color: plan.popular ? 'rgba(255,255,255,0.8)' : '#10B981', flexShrink: 0 }}>✓</span>
                      <span style={{ color: plan.popular ? 'rgba(255,255,255,0.85)' : '#334155' }}>{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* FAQ */}
          <div style={{ maxWidth: 700, margin: '0 auto' }}>
            <h2 style={{ fontSize: 28, textAlign: 'center', marginBottom: 40 }}>Common Questions</h2>
            {[
              { q: 'Can I cancel anytime?', a: 'Yes, absolutely. No lock-ins, no questions asked. Cancel from your account settings anytime.' },
              { q: 'Do you offer student discounts?', a: 'Yes! Students get 30% off Pro. Just verify with your .edu email at checkout.' },
              { q: 'What currencies do you accept?', a: 'We accept payments in 15+ currencies including INR, USD, EUR, GBP, AED, and NGN.' },
              { q: 'Is there a free trial for Pro?', a: 'Yes — 14 days free, no credit card required. Try everything before committing.' },
            ].map((item, i) => (
              <div key={i} style={{ borderBottom: '1px solid #E2E8F0', padding: '20px 0' }}>
                <h4 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>Q: {item.q}</h4>
                <p style={{ color: '#64748B', fontSize: 15 }}>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
