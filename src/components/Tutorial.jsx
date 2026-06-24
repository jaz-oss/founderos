import React, { useState, useEffect } from 'react'

const STEPS = [
  { title: 'Welcome to FounderOS! 👋', desc: 'Your journey to your first income starts right now. Let us show you around in 30 seconds.', target: null },
  { title: 'Your Navigation 🧭', desc: 'Everything you need is in the top bar. 6 powerful modules to run your entire business from one place.', target: null },
  { title: 'Idea Lab 🧠', desc: 'Always start here. Validate your business idea with a real score before spending a single rupee.', target: null },
  { title: 'Build Mode 🏗️', desc: 'Once your idea is validated, follow our step-by-step checklist to launch properly — legal, brand, website, payments.', target: null },
  { title: 'Money Hub 💰', desc: 'Send professional invoices, track every expense, and stay tax-ready — all without a spreadsheet.', target: null },
  { title: 'Growth Engine 📈', desc: 'Get more customers with AI content ideas, a posting calendar, and live metrics tracking.', target: null },
  { title: 'Sage AI 🤖', desc: 'See that robot button in the bottom right? That\'s Sage — your always-on founder AI. Ask it anything, anytime.', target: null },
  { title: "You're ready! 🚀", desc: "That's everything. Now let's build your first income. The only thing left is to start.", target: null, final: true },
]

export default function Tutorial() {
  const [active, setActive] = useState(false)
  const [step, setStep] = useState(0)

  useEffect(() => {
    const seen = localStorage.getItem('fos_tutorial_seen')
    if (!seen) {
      setTimeout(() => setActive(true), 1500)
    }
  }, [])

  const next = () => {
    if (step < STEPS.length - 1) setStep(s => s + 1)
    else finish()
  }

  const prev = () => setStep(s => Math.max(0, s - 1))

  const finish = () => {
    setActive(false)
    localStorage.setItem('fos_tutorial_seen', 'true')
  }

  const replay = () => {
    setStep(0)
    setActive(true)
  }

  const pct = Math.round(((step + 1) / STEPS.length) * 100)
  const current = STEPS[step]

  return (
    <>
      {/* Replay button */}
      <button onClick={replay} title="Replay Tutorial" style={{ position: 'fixed', bottom: 28, left: 28, zIndex: 800, width: 44, height: 44, borderRadius: '50%', background: 'white', border: '2px solid #E2E8F0', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, boxShadow: '0 4px 16px rgba(0,0,0,0.08)', transition: 'all 0.2s' }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = '#2563EB'; e.currentTarget.style.transform = 'scale(1.1)' }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = '#E2E8F0'; e.currentTarget.style.transform = 'scale(1)' }}>
        ?
      </button>

      {/* Overlay */}
      {active && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 1100, background: 'rgba(15,23,42,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <div style={{ background: 'white', borderRadius: 24, padding: 40, maxWidth: 480, width: '100%', boxShadow: '0 32px 100px rgba(0,0,0,0.3)', animation: 'fadeIn 0.3s ease' }}>
            {/* Step indicator */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8' }}>Step {step + 1} of {STEPS.length}</span>
              <button onClick={finish} style={{ background: 'none', border: 'none', color: '#94A3B8', fontSize: 13, cursor: 'pointer', fontWeight: 600, padding: '4px 10px' }}>Skip tour</button>
            </div>

            {/* Progress bar */}
            <div className="progress-bar" style={{ marginBottom: 32, height: 6 }}>
              <div className="progress-fill" style={{ width: `${pct}%`, transition: 'width 0.4s ease' }} />
            </div>

            {/* Content */}
            <div style={{ textAlign: 'center', marginBottom: 32 }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>{current.title.split(' ').slice(-1)[0]}</div>
              <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 12, color: '#0F172A' }}>{current.title}</h2>
              <p style={{ fontSize: 16, color: '#64748B', lineHeight: 1.7 }}>{current.desc}</p>
            </div>

            {/* Dots */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginBottom: 28 }}>
              {STEPS.map((_, i) => (
                <div key={i} style={{ width: i === step ? 20 : 8, height: 8, borderRadius: 50, background: i === step ? '#2563EB' : '#E2E8F0', transition: 'all 0.3s', cursor: 'pointer' }} onClick={() => setStep(i)} />
              ))}
            </div>

            {/* Buttons */}
            <div style={{ display: 'flex', gap: 12 }}>
              {step > 0 && (
                <button onClick={prev} className="btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>← Back</button>
              )}
              <button onClick={next} className="btn-primary" style={{ flex: 2, justifyContent: 'center', fontSize: 16 }}>
                {current.final ? "Let's Go! 🚀" : 'Next →'}
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </>
  )
}
