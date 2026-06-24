import React, { useState, useRef, useEffect } from 'react'

const RESPONSES = [
  { keys: ['hello', 'hi', 'hey', 'what can you do', 'help'], reply: "Hey! 👋 I'm Sage, your founder AI. I can help you validate ideas, get your first client, create content, understand your finances, and keep you motivated when things get tough. What are you working on right now?" },
  { keys: ['validate', 'idea', 'is my idea good', 'business idea', 'concept'], reply: "Love that you're thinking about validation first — that's the founder mindset! 🧠 Here's a quick 5-point check: (1) Is the problem real and painful? (2) Who exactly has this problem? (3) Are people already paying for a worse solution? (4) Can you reach them affordably? (5) Why are YOU the right person to solve it? Head to Idea Lab and run a full validation score!" },
  { keys: ['first client', 'get customer', 'find client', 'no client', 'client'], reply: "Getting that first client is everything — it changes your mindset completely. 🎯 Three moves that work: (1) Warm outreach — message 20 people you already know who might need what you offer. (2) Post your offer on Instagram/LinkedIn with a clear CTA. (3) Offer a discounted 'beta' project to get a testimonial. Your next step: write a list of 20 names right now. Go!" },
  { keys: ['content', 'tiktok', 'instagram', 'social media', 'post', 'reels'], reply: "Content is how Gen Z founders get clients for free — it's your unfair advantage. 📱 Five ideas that go viral for founders: (1) 'I started a business with ₹5k — here's what happened', (2) A mistake you made and what you learned, (3) Day in the life of a young founder, (4) Before vs After your product, (5) Hot take on your industry. Pick one and film it today. Done is better than perfect!" },
  { keys: ['price', 'pricing', 'charge', 'invoice', 'money', 'rate', 'underpric'], reply: "Most Gen Z founders underprice by 40-60% — don't be that person! 💰 Simple pricing formula: figure out your cost (time + tools), double it, then check what competitors charge and price in the middle or higher. And always, always charge upfront or 50% deposit. Use Money Hub to send professional invoices — clients pay faster when it looks legit. What are you pricing right now?" },
  { keys: ['give up', 'quit', 'struggling', 'hard', 'stress', 'fail', 'not working', 'depressed', 'motivat'], reply: "Every single founder you admire has had this exact moment — and most of them had it multiple times. 💪 Here's what to do right now: (1) Write down WHY you started. (2) List 3 small wins you've had, even tiny ones. (3) Do ONE productive task today, just one. The path to success isn't a straight line — it's a series of not-quitting decisions. You've already made it further than most people who never try. What's one small thing you can do today?" },
  { keys: ['register', 'legal', 'company', 'llc', 'pvt', 'gst', 'tax', 'structure'], reply: "Setting up legally is easier than it sounds! 📋 Basic steps for India: (1) Choose structure — Sole Proprietor (easiest), LLP, or Pvt Ltd. (2) Register on MCA portal. (3) Get GST registration if turnover > ₹20L. (4) Open a current account. (5) Get Udyam registration for MSME benefits. Start with Build Mode — it walks you through every step in the right order. Which country are you based in?" },
  { keys: ['market', 'marketing', 'grow', 'audience', 'follower', 'brand'], reply: "Marketing rule #1: pick ONE platform and go all in before spreading out. 📣 For Gen Z founders: TikTok/Reels for reach, LinkedIn for B2B leads, Instagram for community. Post 3x per week, engage with 20 accounts in your niche daily, and DM people who engage with your content. Consistency beats virality every time. Check out Growth Engine for your content calendar — it's ready to go!" },
  { keys: ['invest', 'funding', 'vc', 'angel', 'raise'], reply: "Most businesses don't need VC funding — and honestly, bootstrapping keeps you in control. 💡 But if you want to raise: (1) Build traction first (even ₹1L revenue helps), (2) Have a clear pitch — problem, solution, market size, why you, (3) Target angel investors before VCs, (4) Look at Sequoia Spark, Antler India, 100X.VC for early-stage. Want me to help you think through your pitch?" },
]

const DEFAULT = "That's a great question! 🤔 I'm still leveling up on that topic. My best advice: drop into Founder School for deep dives on most business topics, or post in the FounderOS community to get peer advice. What else can I help you with?"

function getReply(input) {
  const lower = input.toLowerCase()
  for (const r of RESPONSES) {
    if (r.keys.some(k => lower.includes(k))) return r.reply
  }
  return DEFAULT
}

const QUICK = ['Validate my idea', 'Get my first client', 'Content ideas', 'How to price my work']

export default function SageChat() {
  const [open, setOpen] = useState(false)
  const [msgs, setMsgs] = useState([{ from: 'sage', text: "Hey! 👋 I'm Sage, your Gen Z founder AI. Ask me anything about starting, building, or growing your business!" }])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [msgs, typing])

  const send = (text) => {
    const msg = text || input.trim()
    if (!msg) return
    setInput('')
    setMsgs(m => [...m, { from: 'user', text: msg }])
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      setMsgs(m => [...m, { from: 'sage', text: getReply(msg) }])
    }, 1200 + Math.random() * 600)
  }

  return (
    <>
      {/* Floating button */}
      <button onClick={() => setOpen(!open)} style={{ position: 'fixed', bottom: 28, right: 28, zIndex: 900, width: 60, height: 60, borderRadius: '50%', background: 'linear-gradient(135deg, #2563EB, #7C3AED)', border: 'none', cursor: 'pointer', boxShadow: '0 8px 32px rgba(37,99,235,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, transition: 'all 0.2s' }}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
        {open ? '✕' : '🤖'}
      </button>

      {/* Chat panel */}
      {open && (
        <div style={{ position: 'fixed', bottom: 100, right: 28, zIndex: 900, width: 360, height: 520, background: 'white', borderRadius: 20, boxShadow: '0 24px 80px rgba(0,0,0,0.18)', border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {/* Header */}
          <div style={{ background: 'linear-gradient(135deg, #2563EB, #7C3AED)', padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 40, height: 40, background: 'rgba(255,255,255,0.2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>🤖</div>
            <div>
              <div style={{ color: 'white', fontWeight: 800, fontSize: 15 }}>Sage</div>
              <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12 }}>Your Founder AI · Always here</div>
            </div>
            <div style={{ marginLeft: 'auto', width: 8, height: 8, background: '#4ADE80', borderRadius: '50%' }} />
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            {msgs.map((m, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: m.from === 'user' ? 'flex-end' : 'flex-start' }}>
                <div style={{ maxWidth: '80%', padding: '10px 14px', borderRadius: m.from === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px', background: m.from === 'user' ? 'linear-gradient(135deg, #2563EB, #7C3AED)' : '#F1F5F9', color: m.from === 'user' ? 'white' : '#0F172A', fontSize: 14, lineHeight: 1.6 }}>
                  {m.text}
                </div>
              </div>
            ))}
            {typing && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '10px 14px', background: '#F1F5F9', borderRadius: '18px 18px 18px 4px', width: 'fit-content' }}>
                {[0, 1, 2].map(i => (
                  <div key={i} style={{ width: 7, height: 7, background: '#94A3B8', borderRadius: '50%', animation: `bounce 1s ${i * 0.15}s infinite` }} />
                ))}
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick replies */}
          <div style={{ padding: '8px 12px', display: 'flex', gap: 6, flexWrap: 'wrap', borderTop: '1px solid #F1F5F9' }}>
            {QUICK.map(q => (
              <button key={q} onClick={() => send(q)} style={{ padding: '5px 12px', background: '#EFF6FF', color: '#2563EB', border: 'none', borderRadius: 50, fontSize: 12, fontWeight: 600, cursor: 'pointer', transition: 'all 0.15s' }}
                onMouseEnter={e => { e.currentTarget.style.background = '#2563EB'; e.currentTarget.style.color = 'white' }}
                onMouseLeave={e => { e.currentTarget.style.background = '#EFF6FF'; e.currentTarget.style.color = '#2563EB' }}>
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <div style={{ padding: '12px 16px', borderTop: '1px solid #E2E8F0', display: 'flex', gap: 10 }}>
            <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} placeholder="Ask Sage anything..." style={{ flex: 1, padding: '10px 14px', border: '2px solid #E2E8F0', borderRadius: 50, fontSize: 14, fontFamily: 'inherit', outline: 'none', transition: 'border-color 0.2s' }}
              onFocus={e => e.target.style.borderColor = '#2563EB'}
              onBlur={e => e.target.style.borderColor = '#E2E8F0'} />
            <button onClick={() => send()} style={{ width: 40, height: 40, background: 'linear-gradient(135deg, #2563EB, #7C3AED)', border: 'none', borderRadius: '50%', color: 'white', fontSize: 16, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>→</button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes bounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-6px); }
        }
      `}</style>
    </>
  )
}
