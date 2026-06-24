import React, { useState } from 'react'
import { Link } from 'react-router-dom'

// ───── MONEY HUB ─────
const transactions = [
  { type: 'income', desc: 'Logo Design - Aryan Co.', amount: 15000, date: 'Jun 20' },
  { type: 'income', desc: 'Social Media Package', amount: 25000, date: 'Jun 18' },
  { type: 'expense', desc: 'Canva Pro', amount: 1200, date: 'Jun 15' },
  { type: 'income', desc: 'Website Redesign', amount: 40000, date: 'Jun 10' },
  { type: 'expense', desc: 'Domain & Hosting', amount: 3500, date: 'Jun 8' },
  { type: 'expense', desc: 'Client Meeting Uber', amount: 450, date: 'Jun 5' },
]

export function MoneyHub() {
  const [invoiceForm, setInvoiceForm] = useState({ client: '', service: '', amount: '', due: '' })
  const [invoiceSent, setInvoiceSent] = useState(false)

  const income = transactions.filter(t => t.type === 'income').reduce((a, t) => a + t.amount, 0)
  const expenses = transactions.filter(t => t.type === 'expense').reduce((a, t) => a + t.amount, 0)
  const profit = income - expenses

  const sendInvoice = () => {
    if (!invoiceForm.client || !invoiceForm.amount) return
    setInvoiceSent(true)
    setTimeout(() => setInvoiceSent(false), 3000)
    setInvoiceForm({ client: '', service: '', amount: '', due: '' })
  }

  return (
    <div className="page">
      <div className="page-hero">
        <div className="container">
          <div className="badge" style={{ marginBottom: 16 }}>💰 Money Hub</div>
          <h1>Your Financial Dashboard</h1>
          <p>Track every rupee in and out. Send invoices. Stay tax-ready.</p>
        </div>
      </div>
      <div className="section">
        <div className="container">
          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20, marginBottom: 40 }}>
            {[
              { label: 'Total Income', value: `₹${income.toLocaleString()}`, color: '#10B981', bg: '#ECFDF5' },
              { label: 'Total Expenses', value: `₹${expenses.toLocaleString()}`, color: '#EF4444', bg: '#FFF1F2' },
              { label: 'Net Profit', value: `₹${profit.toLocaleString()}`, color: '#2563EB', bg: '#EFF6FF' },
            ].map(s => (
              <div key={s.label} style={{ background: s.bg, border: `1px solid ${s.color}20`, borderRadius: 16, padding: 28 }}>
                <div style={{ fontSize: 13, color: '#64748B', marginBottom: 8, fontWeight: 600 }}>{s.label}</div>
                <div style={{ fontSize: 32, fontWeight: 900, color: s.color }}>{s.value}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
            {/* Transactions */}
            <div className="card">
              <h3 style={{ fontSize: 18, marginBottom: 20 }}>Recent Transactions</h3>
              {transactions.map((t, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: i < transactions.length - 1 ? '1px solid #F1F5F9' : 'none' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10, background: t.type === 'income' ? '#ECFDF5' : '#FFF1F2', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>
                      {t.type === 'income' ? '⬆️' : '⬇️'}
                    </div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: '#0F172A' }}>{t.desc}</div>
                      <div style={{ fontSize: 12, color: '#94A3B8' }}>{t.date}</div>
                    </div>
                  </div>
                  <span style={{ fontWeight: 700, fontSize: 15, color: t.type === 'income' ? '#10B981' : '#EF4444' }}>
                    {t.type === 'income' ? '+' : '-'}₹{t.amount.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            {/* Invoice creator */}
            <div className="card">
              <h3 style={{ fontSize: 18, marginBottom: 20 }}>Create Invoice</h3>
              {invoiceSent && <div style={{ background: '#ECFDF5', color: '#10B981', padding: '12px 16px', borderRadius: 10, marginBottom: 16, fontWeight: 600 }}>✅ Invoice sent successfully!</div>}
              <div className="form-group">
                <label className="form-label">Client Name</label>
                <input className="form-input" placeholder="Aryan Sharma" value={invoiceForm.client} onChange={e => setInvoiceForm({ ...invoiceForm, client: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Service Description</label>
                <input className="form-input" placeholder="Logo Design + Brand Kit" value={invoiceForm.service} onChange={e => setInvoiceForm({ ...invoiceForm, service: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Amount (₹)</label>
                <input className="form-input" type="number" placeholder="15000" value={invoiceForm.amount} onChange={e => setInvoiceForm({ ...invoiceForm, amount: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Due Date</label>
                <input className="form-input" type="date" value={invoiceForm.due} onChange={e => setInvoiceForm({ ...invoiceForm, due: e.target.value })} />
              </div>
              <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={sendInvoice}>📧 Send Invoice</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ───── TEAM & HIRE ─────
const freelancers = [
  { name: 'Riya Sharma', role: 'UI/UX Designer', rate: '₹1,200/hr', rating: 4.9, reviews: 47, skills: ['Figma', 'Branding', 'Webflow'], avatar: '👩🏽' },
  { name: 'Karan Mehta', role: 'Full Stack Dev', rate: '₹1,800/hr', rating: 4.8, reviews: 63, skills: ['React', 'Node.js', 'MongoDB'], avatar: '👨🏽' },
  { name: 'Aisha Okoye', role: 'Content Writer', rate: '₹800/hr', rating: 5.0, reviews: 31, skills: ['SEO', 'Copywriting', 'Blogs'], avatar: '👩🏿' },
  { name: 'Dev Patel', role: 'Growth Marketer', rate: '₹1,400/hr', rating: 4.7, reviews: 28, skills: ['Meta Ads', 'SEO', 'Email'], avatar: '👨🏽' },
  { name: 'Sofia Chen', role: 'Video Editor', rate: '₹900/hr', rating: 4.9, reviews: 55, skills: ['Premiere', 'After Effects', 'Reels'], avatar: '👩🏻' },
  { name: 'Ade Williams', role: 'Social Media Mgr', rate: '₹1,000/hr', rating: 4.8, reviews: 39, skills: ['Instagram', 'TikTok', 'Strategy'], avatar: '👨🏿' },
]

export function TeamHire() {
  const [jobForm, setJobForm] = useState({ title: '', desc: '', budget: '', skills: '' })
  const [posted, setPosted] = useState(false)

  const postJob = () => {
    if (!jobForm.title) return
    setPosted(true)
    setTimeout(() => setPosted(false), 3000)
    setJobForm({ title: '', desc: '', budget: '', skills: '' })
  }

  return (
    <div className="page">
      <div className="page-hero">
        <div className="container">
          <div className="badge" style={{ marginBottom: 16 }}>👥 Team & Hire</div>
          <h1>Find Your Dream Team</h1>
          <p>Browse top freelancers trusted by Gen Z founders or post a job to find the perfect match.</p>
        </div>
      </div>
      <div className="section">
        <div className="container">
          <h2 style={{ fontSize: 24, marginBottom: 28 }}>Top Freelancers</h2>
          <div className="grid-3" style={{ marginBottom: 60 }}>
            {freelancers.map((f, i) => (
              <div key={i} className="card" style={{ transition: 'all 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.1)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
                  <span style={{ fontSize: 40 }}>{f.avatar}</span>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 15 }}>{f.name}</div>
                    <div style={{ fontSize: 13, color: '#64748B' }}>{f.role}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
                  {f.skills.map(s => <span key={s} className="tag tag-blue">{s}</span>)}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 700, color: '#10B981', fontSize: 15 }}>{f.rate}</span>
                  <span style={{ fontSize: 13, color: '#64748B' }}>⭐ {f.rating} ({f.reviews})</span>
                </div>
                <button className="btn-blue" style={{ width: '100%', justifyContent: 'center', marginTop: 16, padding: '10px' }}>Hire Now</button>
              </div>
            ))}
          </div>

          {/* Post a job */}
          <div style={{ maxWidth: 640, margin: '0 auto' }}>
            <h2 style={{ fontSize: 24, marginBottom: 24 }}>Post a Job</h2>
            <div className="card" style={{ padding: 36 }}>
              {posted && <div style={{ background: '#ECFDF5', color: '#10B981', padding: '12px 16px', borderRadius: 10, marginBottom: 20, fontWeight: 600 }}>✅ Job posted! You'll get applications within 24hrs.</div>}
              <div className="form-group">
                <label className="form-label">Job Title</label>
                <input className="form-input" placeholder="e.g. Need a logo designer for my fashion brand" value={jobForm.title} onChange={e => setJobForm({ ...jobForm, title: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Job Description</label>
                <textarea className="form-textarea" placeholder="Describe what you need, timeline, and deliverables..." value={jobForm.desc} onChange={e => setJobForm({ ...jobForm, desc: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Budget</label>
                <input className="form-input" placeholder="e.g. ₹5,000 fixed / ₹800 per hour" value={jobForm.budget} onChange={e => setJobForm({ ...jobForm, budget: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Skills Required</label>
                <input className="form-input" placeholder="e.g. Figma, Illustrator, Branding" value={jobForm.skills} onChange={e => setJobForm({ ...jobForm, skills: e.target.value })} />
              </div>
              <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={postJob}>📢 Post Job</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ───── GROWTH ENGINE ─────
const contentIdeas = [
  'POV: I started a business with ₹5,000 — here\'s what happened 📈',
  'The mistake that cost me my first client (and what I learned)',
  'Day in the life of a 20-year-old founder 🏗️',
  'I doubled my prices and got MORE clients — here\'s why',
  'Before vs After using FounderOS for 30 days 🔥',
  '5 things I wish I knew before starting my business',
  'How I got my first client with zero followers 👀',
  'The DM template that got me 3 clients in a week',
]

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const PLATFORMS = ['Instagram', 'TikTok', 'LinkedIn', 'Twitter']

export function GrowthEngine() {
  const [currentIdea, setCurrentIdea] = useState(0)
  const [metric, setMetric] = useState({ followers: 1240, reach: 8400, leads: 23, revenue: 45000 })

  const newIdea = () => setCurrentIdea(i => (i + 1) % contentIdeas.length)

  return (
    <div className="page">
      <div className="page-hero">
        <div className="container">
          <div className="badge" style={{ marginBottom: 16 }}>📈 Growth Engine</div>
          <h1>Grow Your Audience & Revenue</h1>
          <p>AI content ideas, posting calendar, and real-time metrics to keep you growing every week.</p>
        </div>
      </div>
      <div className="section">
        <div className="container">
          {/* Metrics */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 40 }}>
            {[
              { label: 'Followers', value: metric.followers.toLocaleString(), icon: '👥', color: '#7C3AED' },
              { label: 'Monthly Reach', value: metric.reach.toLocaleString(), icon: '📡', color: '#2563EB' },
              { label: 'Leads This Month', value: metric.leads, icon: '🎯', color: '#F97316' },
              { label: 'Revenue from Content', value: `₹${metric.revenue.toLocaleString()}`, icon: '💰', color: '#10B981' },
            ].map(m => (
              <div key={m.label} className="card" style={{ textAlign: 'center', padding: 24 }}>
                <div style={{ fontSize: 28, marginBottom: 8 }}>{m.icon}</div>
                <div style={{ fontSize: 26, fontWeight: 900, color: m.color }}>{m.value}</div>
                <div style={{ fontSize: 12, color: '#94A3B8', marginTop: 4 }}>{m.label}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
            {/* Content calendar */}
            <div className="card">
              <h3 style={{ fontSize: 18, marginBottom: 20 }}>📅 Content Calendar — This Week</h3>
              {DAYS.map((day, i) => (
                <div key={day} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 0', borderBottom: i < 6 ? '1px solid #F1F5F9' : 'none' }}>
                  <div style={{ width: 40, fontSize: 13, fontWeight: 700, color: [0, 2, 4].includes(i) ? '#2563EB' : '#94A3B8' }}>{day}</div>
                  {[0, 2, 4].includes(i) ? (
                    <div style={{ flex: 1, background: '#EFF6FF', borderRadius: 8, padding: '8px 12px' }}>
                      <div style={{ fontSize: 12, fontWeight: 600, color: '#2563EB' }}>{PLATFORMS[i % PLATFORMS.length]}</div>
                      <div style={{ fontSize: 12, color: '#334155', marginTop: 2 }}>{contentIdeas[i].substring(0, 45)}...</div>
                    </div>
                  ) : (
                    <div style={{ flex: 1, color: '#CBD5E1', fontSize: 13 }}>Rest day</div>
                  )}
                </div>
              ))}
            </div>

            {/* Content idea generator */}
            <div>
              <div className="card" style={{ marginBottom: 24 }}>
                <h3 style={{ fontSize: 18, marginBottom: 8 }}>💡 Content Idea Generator</h3>
                <p style={{ fontSize: 14, color: '#64748B', marginBottom: 20 }}>Get viral content ideas for your niche instantly.</p>
                <div style={{ background: 'linear-gradient(135deg, #EFF6FF, #FFF7ED)', border: '1px solid #E2E8F0', borderRadius: 14, padding: 24, marginBottom: 20, minHeight: 100, display: 'flex', alignItems: 'center' }}>
                  <p style={{ fontSize: 16, fontWeight: 600, color: '#0F172A', lineHeight: 1.5 }}>"{contentIdeas[currentIdea]}"</p>
                </div>
                <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={newIdea}>🎲 Generate New Idea</button>
              </div>

              <div className="card">
                <h3 style={{ fontSize: 16, marginBottom: 16 }}>🏆 Top Performing Content Types</h3>
                {[
                  { type: 'Behind the scenes', pct: 87 },
                  { type: 'Founder story', pct: 73 },
                  { type: 'Before & After', pct: 68 },
                  { type: 'Quick tips (3-5)', pct: 61 },
                ].map(c => (
                  <div key={c.type} style={{ marginBottom: 14 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
                      <span style={{ fontWeight: 600, color: '#334155' }}>{c.type}</span>
                      <span style={{ color: '#64748B' }}>{c.pct}% engagement</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${c.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ───── FOUNDER SCHOOL ─────
const courses = [
  { icon: '💰', title: 'Pricing Your Work Right', desc: 'Stop undercharging. Learn to price with confidence.', lessons: 6, duration: '45 min', progress: 100, tag: 'Money', color: '#ECFDF5', accent: '#10B981' },
  { icon: '🎯', title: 'Getting Your First Client', desc: 'Proven outreach methods that actually work in 2024.', lessons: 8, duration: '60 min', progress: 65, tag: 'Sales', color: '#EFF6FF', accent: '#2563EB' },
  { icon: '📱', title: 'Social Media for Founders', desc: 'Build an audience that converts — without burning out.', lessons: 10, duration: '80 min', progress: 30, tag: 'Growth', color: '#FFF7ED', accent: '#F97316' },
  { icon: '🧾', title: 'Tax Basics for Beginners', desc: 'Understand GST, ITR, and stay compliant easily.', lessons: 5, duration: '35 min', progress: 0, tag: 'Finance', color: '#F5F3FF', accent: '#7C3AED' },
  { icon: '🤝', title: 'Negotiation Masterclass', desc: 'Get paid what you deserve. Every. Single. Time.', lessons: 7, duration: '55 min', progress: 0, tag: 'Skills', color: '#FFF1F2', accent: '#E11D48' },
  { icon: '📣', title: 'Brand Storytelling', desc: 'Build a brand people remember and talk about.', lessons: 9, duration: '70 min', progress: 0, tag: 'Brand', color: '#FFFBEB', accent: '#D97706' },
]

export function FounderSchool() {
  const totalProgress = Math.round(courses.reduce((a, c) => a + c.progress, 0) / courses.length)

  return (
    <div className="page">
      <div className="page-hero">
        <div className="container">
          <div className="badge" style={{ marginBottom: 16 }}>🎓 Founder School</div>
          <h1>Learn What School Never Taught You</h1>
          <p>Bite-sized lessons from real founders. Learn exactly what you need, when you need it.</p>
        </div>
      </div>
      <div className="section">
        <div className="container">
          {/* Overall progress */}
          <div className="card" style={{ marginBottom: 40, padding: 32, background: 'linear-gradient(135deg, #0F172A, #1E3A8A)', border: 'none' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20 }}>
              <div>
                <h3 style={{ color: 'white', fontSize: 20, marginBottom: 6 }}>Your Learning Journey</h3>
                <p style={{ color: '#94A3B8', fontSize: 14 }}>{courses.filter(c => c.progress === 100).length} of {courses.length} courses completed</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 40, fontWeight: 900, color: '#F97316' }}>{totalProgress}%</div>
                <div style={{ color: '#94A3B8', fontSize: 13 }}>Overall Progress</div>
              </div>
            </div>
            <div style={{ marginTop: 20 }} className="progress-bar">
              <div className="progress-fill" style={{ width: `${totalProgress}%` }} />
            </div>
          </div>

          <div className="grid-3">
            {courses.map((c, i) => (
              <div key={i} className="card" style={{ transition: 'all 0.2s', cursor: 'pointer' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.1)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                  <div style={{ width: 48, height: 48, background: c.color, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>{c.icon}</div>
                  <span className="tag" style={{ background: c.color, color: c.accent }}>{c.tag}</span>
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 8 }}>{c.title}</h3>
                <p style={{ fontSize: 13, color: '#64748B', marginBottom: 16, lineHeight: 1.6 }}>{c.desc}</p>
                <div style={{ display: 'flex', gap: 16, fontSize: 12, color: '#94A3B8', marginBottom: 16 }}>
                  <span>📚 {c.lessons} lessons</span>
                  <span>⏱ {c.duration}</span>
                </div>
                <div className="progress-bar" style={{ marginBottom: 8 }}>
                  <div className="progress-fill" style={{ width: `${c.progress}%`, background: c.accent }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                  <span style={{ color: '#94A3B8' }}>{c.progress}% complete</span>
                  <span style={{ color: c.accent, fontWeight: 700 }}>{c.progress === 100 ? '✓ Done' : c.progress > 0 ? 'Continue →' : 'Start →'}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
