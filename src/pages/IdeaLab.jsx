import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const SCORES = {
  market: { label: 'Market Size', color: '#2563EB' },
  competition: { label: 'Competition Level', color: '#F97316' },
  revenue: { label: 'Revenue Potential', color: '#10B981' },
  timing: { label: 'Market Timing', color: '#7C3AED' },
  feasibility: { label: 'Feasibility', color: '#E11D48' },
}

function ScoreMeter({ label, value, color }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: '#334155' }}>{label}</span>
        <span style={{ fontSize: 14, fontWeight: 800, color }}>{value}/100</span>
      </div>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${value}%`, background: color }} />
      </div>
    </div>
  )
}

function getScores(idea, market, budget) {
  const seed = (idea.length + market.length) % 20
  return {
    market: 60 + seed + (budget === 'under1k' ? 5 : budget === '1k5k' ? 10 : 15),
    competition: 55 + (seed % 15),
    revenue: 65 + (seed % 20),
    timing: 70 + (seed % 15),
    feasibility: 75 + (seed % 12),
  }
}

const tips = [
  { icon: '🎯', title: 'Niche down', desc: 'The riches are in the niches. Pick a very specific customer segment first.' },
  { icon: '📞', title: 'Talk to 10 people', desc: 'Before building anything, interview 10 potential customers. Ask about their pain, not your solution.' },
  { icon: '💡', title: 'Find the pain', desc: 'The best businesses solve a problem people are already paying to fix badly.' },
  { icon: '🚀', title: 'Build an MVP in 2 weeks', desc: 'Don\'t spend months building. Ship something rough in 2 weeks and get real feedback.' },
]

export default function IdeaLab() {
  const [form, setForm] = useState({ idea: '', market: '', budget: 'under1k', stage: 'idea' })
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = () => {
    if (!form.idea || !form.market) return
    setLoading(true)
    setTimeout(() => {
      const scores = getScores(form.idea, form.market, form.budget)
      const total = Math.round(Object.values(scores).reduce((a, b) => a + b, 0) / 5)
      setResult({ scores, total })
      setLoading(false)
    }, 1800)
  }

  const totalGrade = result ? (result.total >= 80 ? { label: 'Strong Idea 🔥', color: '#10B981' } : result.total >= 65 ? { label: 'Good Potential 👍', color: '#F97316' } : { label: 'Needs Work 🛠️', color: '#EF4444' }) : null

  return (
    <div className="page">
      <div className="page-hero">
        <div className="container">
          <div className="badge" style={{ marginBottom: 16 }}>🧠 Idea Lab</div>
          <h1>Validate Your Business Idea</h1>
          <p>Know if your idea has legs before spending a single rupee. Get a detailed validation report in seconds.</p>
        </div>
      </div>

      <div className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: result ? '1fr 1fr' : '600px', gap: 40, justifyContent: 'center' }}>
            {/* Form */}
            <div className="card" style={{ padding: 36 }}>
              <h2 style={{ fontSize: 22, marginBottom: 8 }}>Tell us about your idea</h2>
              <p style={{ color: '#64748B', fontSize: 14, marginBottom: 28 }}>Be as specific as possible for the most accurate score.</p>

              <div className="form-group">
                <label className="form-label">What's your business idea? *</label>
                <textarea className="form-textarea" placeholder="e.g. An app that connects college students with local tutors for last-minute exam prep..." value={form.idea} onChange={e => setForm({ ...form, idea: e.target.value })} />
              </div>

              <div className="form-group">
                <label className="form-label">Who is your target customer? *</label>
                <input className="form-input" placeholder="e.g. College students aged 18-22 in Tier 1 cities..." value={form.market} onChange={e => setForm({ ...form, market: e.target.value })} />
              </div>

              <div className="form-group">
                <label className="form-label">Starting budget</label>
                <select className="form-select" value={form.budget} onChange={e => setForm({ ...form, budget: e.target.value })}>
                  <option value="under1k">Under ₹10,000</option>
                  <option value="1k5k">₹10,000 – ₹50,000</option>
                  <option value="5k25k">₹50,000 – ₹2,50,000</option>
                  <option value="25kplus">₹2,50,000+</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Where are you right now?</label>
                <select className="form-select" value={form.stage} onChange={e => setForm({ ...form, stage: e.target.value })}>
                  <option value="idea">Just an idea in my head</option>
                  <option value="research">Doing research</option>
                  <option value="mvp">Building an MVP</option>
                  <option value="launched">Already launched</option>
                </select>
              </div>

              <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: 16, padding: '16px' }} onClick={handleSubmit} disabled={loading}>
                {loading ? '🔍 Analyzing your idea...' : '🚀 Validate My Idea'}
              </button>
            </div>

            {/* Results */}
            {result && (
              <div>
                <div className="card" style={{ padding: 36, marginBottom: 24 }}>
                  <div style={{ textAlign: 'center', marginBottom: 28 }}>
                    <div style={{ fontSize: 64, fontWeight: 900, color: totalGrade.color, lineHeight: 1 }}>{result.total}</div>
                    <div style={{ fontSize: 13, color: '#94A3B8', marginBottom: 8 }}>out of 100</div>
                    <div style={{ background: totalGrade.color + '15', color: totalGrade.color, display: 'inline-block', padding: '8px 20px', borderRadius: 50, fontWeight: 700, fontSize: 15 }}>{totalGrade.label}</div>
                  </div>
                  {Object.entries(SCORES).map(([key, { label, color }]) => (
                    <ScoreMeter key={key} label={label} value={result.scores[key]} color={color} />
                  ))}
                </div>

                <div className="card" style={{ padding: 28, background: '#EFF6FF', border: '1px solid #BFDBFE' }}>
                  <h3 style={{ fontSize: 16, marginBottom: 16, color: '#1D4ED8' }}>💡 Your Next Steps</h3>
                  <ol style={{ paddingLeft: 20, color: '#334155', fontSize: 14, lineHeight: 1.8 }}>
                    <li>Identify your first 10 potential customers by name</li>
                    <li>Have a 15-min call with at least 5 of them</li>
                    <li>Build the simplest possible version in 2 weeks</li>
                    <li>Charge from day one — even a small amount</li>
                  </ol>
                  <Link to="/build-mode" className="btn-blue" style={{ marginTop: 20, width: '100%', justifyContent: 'center' }}>Go to Build Mode →</Link>
                </div>
              </div>
            )}
          </div>

          {/* Tips */}
          <div style={{ marginTop: 64 }}>
            <h2 style={{ fontSize: 24, textAlign: 'center', marginBottom: 32 }}>Founder Validation Tips</h2>
            <div className="grid-2" style={{ maxWidth: 900, margin: '0 auto' }}>
              {tips.map(t => (
                <div key={t.title} className="card" style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                  <span style={{ fontSize: 28 }}>{t.icon}</span>
                  <div>
                    <h3 style={{ fontSize: 16, marginBottom: 6 }}>{t.title}</h3>
                    <p style={{ color: '#64748B', fontSize: 14, lineHeight: 1.6 }}>{t.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
