import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const STEPS = [
  {
    section: '⚖️ Legal Setup', color: '#EFF6FF', accent: '#2563EB',
    items: ['Choose a business structure (Sole Proprietor / LLP / Pvt Ltd)', 'Register your business name', 'Get a PAN/Tax ID for your business', 'Open a dedicated business bank account', 'Get any required licenses for your industry']
  },
  {
    section: '🎨 Brand Identity', color: '#FFF7ED', accent: '#F97316',
    items: ['Choose a memorable business name', 'Create a logo (use Canva or hire a designer)', 'Define your brand colors and fonts', 'Write a one-line description of what you do', 'Set up your social media handles']
  },
  {
    section: '🌐 Online Presence', color: '#ECFDF5', accent: '#10B981',
    items: ['Buy a domain name', 'Build a simple website or landing page', 'Set up a Google Business Profile', 'Create a LinkedIn company page', 'Set up a professional email (yourname@yourdomain.com)']
  },
  {
    section: '💳 Payment Setup', color: '#F5F3FF', accent: '#7C3AED',
    items: ['Set up Razorpay / Stripe / PayPal', 'Create your first invoice template', 'Define your pricing and payment terms', 'Set up a simple bookkeeping system', 'Understand your tax obligations']
  },
  {
    section: '🚀 Launch', color: '#FFF1F2', accent: '#E11D48',
    items: ['Tell your personal network first', 'Post your launch on LinkedIn and Instagram', 'Get your first 3 customers from warm outreach', 'Ask for testimonials from early customers', 'Set up basic analytics to track visitors']
  },
]

export default function BuildMode() {
  const [checked, setChecked] = useState({})

  const toggle = (key) => setChecked(c => ({ ...c, [key]: !c[key] }))

  const total = STEPS.reduce((a, s) => a + s.items.length, 0)
  const done = Object.values(checked).filter(Boolean).length
  const pct = Math.round((done / total) * 100)

  return (
    <div className="page">
      <div className="page-hero">
        <div className="container">
          <div className="badge" style={{ marginBottom: 16 }}>🏗️ Build Mode</div>
          <h1>Launch Checklist</h1>
          <p>Follow every step to go from zero to a fully launched business. Check off as you go.</p>
        </div>
      </div>

      <div className="section">
        <div className="container" style={{ maxWidth: 800 }}>
          {/* Progress */}
          <div className="card" style={{ marginBottom: 40, padding: 32 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div>
                <h3 style={{ fontSize: 18, marginBottom: 4 }}>Your Progress</h3>
                <p style={{ color: '#64748B', fontSize: 14 }}>{done} of {total} tasks completed</p>
              </div>
              <div style={{ fontSize: 36, fontWeight: 900, color: pct >= 80 ? '#10B981' : pct >= 40 ? '#F97316' : '#2563EB' }}>{pct}%</div>
            </div>
            <div className="progress-bar" style={{ height: 12 }}>
              <div className="progress-fill" style={{ width: `${pct}%` }} />
            </div>
            {pct === 100 && <div style={{ marginTop: 16, background: '#ECFDF5', color: '#10B981', padding: '12px 20px', borderRadius: 12, fontWeight: 700, textAlign: 'center' }}>🎉 You're fully launched! Time to get customers.</div>}
          </div>

          {/* Checklist */}
          {STEPS.map((section, si) => (
            <div key={si} className="card" style={{ marginBottom: 24, padding: 0, overflow: 'hidden' }}>
              <div style={{ background: section.color, padding: '20px 28px', borderBottom: '1px solid #E2E8F0' }}>
                <h3 style={{ fontSize: 18, color: section.accent }}>{section.section}</h3>
              </div>
              <div style={{ padding: '8px 28px 20px' }}>
                {section.items.map((item, ii) => {
                  const key = `${si}-${ii}`
                  return (
                    <div key={ii} onClick={() => toggle(key)} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 0', borderBottom: ii < section.items.length - 1 ? '1px solid #F1F5F9' : 'none', cursor: 'pointer', transition: 'opacity 0.15s' }}>
                      <div style={{ width: 22, height: 22, borderRadius: 6, border: checked[key] ? 'none' : '2px solid #CBD5E1', background: checked[key] ? section.accent : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all 0.2s' }}>
                        {checked[key] && <span style={{ color: 'white', fontSize: 13, fontWeight: 700 }}>✓</span>}
                      </div>
                      <span style={{ fontSize: 15, color: checked[key] ? '#94A3B8' : '#334155', textDecoration: checked[key] ? 'line-through' : 'none', transition: 'all 0.2s' }}>{item}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}

          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/money-hub" className="btn-primary" style={{ fontSize: 16, padding: '16px 36px' }}>Next: Set up Money Hub →</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
