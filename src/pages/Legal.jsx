import React from 'react'
import { Link } from 'react-router-dom'

function LegalLayout({ title, lastUpdated, sections }) {
  return (
    <div className="page">
      <div className="page-hero">
        <div className="container">
          <h1>{title}</h1>
          <p style={{ marginTop: 8 }}>Last updated: {lastUpdated}</p>
        </div>
      </div>
      <div className="section">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 48, alignItems: 'start', maxWidth: 1000 }}>
          {/* TOC */}
          <div style={{ position: 'sticky', top: 96 }}>
            <div className="card" style={{ padding: 20 }}>
              <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#94A3B8', marginBottom: 12 }}>Contents</div>
              {sections.map((s, i) => (
                <a key={i} href={`#section-${i}`} style={{ display: 'block', padding: '7px 0', fontSize: 13, color: '#64748B', fontWeight: 500, borderBottom: '1px solid #F1F5F9', textDecoration: 'none', transition: 'color 0.15s' }}
                  onMouseEnter={e => e.currentTarget.style.color = '#2563EB'}
                  onMouseLeave={e => e.currentTarget.style.color = '#64748B'}>
                  {i + 1}. {s.title}
                </a>
              ))}
            </div>
          </div>

          {/* Content */}
          <div>
            {sections.map((s, i) => (
              <div key={i} id={`section-${i}`} style={{ marginBottom: 40 }}>
                <h2 style={{ fontSize: 22, marginBottom: 16, paddingBottom: 12, borderBottom: '2px solid #F1F5F9' }}>{i + 1}. {s.title}</h2>
                <div style={{ color: '#334155', fontSize: 15, lineHeight: 1.8 }} dangerouslySetInnerHTML={{ __html: s.content }} />
              </div>
            ))}
            <div style={{ marginTop: 48, padding: 24, background: '#F8FAFC', borderRadius: 16, border: '1px solid #E2E8F0' }}>
              <p style={{ color: '#64748B', fontSize: 14 }}>Questions about this policy? Email us at <a href="mailto:legal@founderos.com" style={{ color: '#2563EB' }}>legal@founderos.com</a></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function Privacy() {
  return <LegalLayout
    title="Privacy Policy"
    lastUpdated="January 1, 2025"
    sections={[
      { title: 'Introduction', content: '<p>FounderOS Inc. ("FounderOS", "we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our platform.</p><p style="margin-top:12px">By using FounderOS, you agree to the collection and use of information in accordance with this policy. If you disagree, please do not use our services.</p>' },
      { title: 'Information We Collect', content: '<p><strong>Account Information:</strong> Name, email address, password, and profile details you provide when registering.</p><p style="margin-top:10px"><strong>Business Information:</strong> Business ideas, financial data, invoices, and other content you create on our platform.</p><p style="margin-top:10px"><strong>Usage Data:</strong> Pages visited, features used, time spent, clicks, and interaction patterns.</p><p style="margin-top:10px"><strong>Payment Information:</strong> Billing details processed securely through our payment partners (we never store raw card numbers).</p><p style="margin-top:10px"><strong>Device & Technical Data:</strong> IP address, browser type, operating system, and cookies.</p>' },
      { title: 'How We Use Your Information', content: '<ul style="padding-left:20px;line-height:2.2"><li>Provide, operate, and improve our services</li><li>Process payments and send invoices</li><li>Send important account notifications</li><li>Personalize your experience and recommendations</li><li>Analyze usage to improve features</li><li>Prevent fraud and ensure platform security</li><li>Comply with legal obligations</li></ul>' },
      { title: 'Data Sharing', content: '<p>We do <strong>not</strong> sell your personal data. We share information only in these circumstances:</p><ul style="padding-left:20px;margin-top:10px;line-height:2.2"><li><strong>Service Providers:</strong> Trusted third parties who assist in operating our platform (hosting, payment processing, analytics) under strict confidentiality agreements</li><li><strong>Legal Requirements:</strong> When required by law, court order, or to protect our rights</li><li><strong>Business Transfers:</strong> In the event of a merger or acquisition, with prior notice to users</li></ul>' },
      { title: 'Data Retention', content: '<p>We retain your data for as long as your account is active. If you delete your account, we remove your personal data within 30 days, except where required by law to retain it longer (e.g., financial records for tax purposes may be kept for 7 years).</p>' },
      { title: 'Your Rights', content: '<p>You have the right to:</p><ul style="padding-left:20px;margin-top:10px;line-height:2.2"><li><strong>Access:</strong> Request a copy of your personal data</li><li><strong>Correction:</strong> Update inaccurate information</li><li><strong>Deletion:</strong> Request deletion of your data ("right to be forgotten")</li><li><strong>Portability:</strong> Export your data in a machine-readable format</li><li><strong>Objection:</strong> Opt out of certain processing activities</li></ul><p style="margin-top:12px">To exercise any right, email <a href="mailto:privacy@founderos.com" style="color:#2563EB">privacy@founderos.com</a>.</p>' },
      { title: 'Cookies', content: '<p>We use cookies to enhance your experience. Types of cookies we use:</p><ul style="padding-left:20px;margin-top:10px;line-height:2.2"><li><strong>Essential:</strong> Required for the platform to function</li><li><strong>Analytics:</strong> Help us understand how users interact with FounderOS</li><li><strong>Preferences:</strong> Remember your settings like currency and language</li></ul><p style="margin-top:12px">You can control cookies through your browser settings. Disabling essential cookies may affect functionality.</p>' },
      { title: "Children's Privacy", content: '<p>FounderOS is not intended for users under 13 years of age. We do not knowingly collect personal information from children under 13. If we discover we have collected such data, we will delete it immediately. If you believe a child under 13 has provided us with personal information, please contact us at <a href="mailto:privacy@founderos.com" style="color:#2563EB">privacy@founderos.com</a>.</p>' },
      { title: 'Security', content: '<p>We implement industry-standard security measures including SSL/TLS encryption, secure password hashing, regular security audits, and restricted access to personal data. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.</p>' },
      { title: 'Changes to This Policy', content: '<p>We may update this Privacy Policy from time to time. We will notify you of significant changes via email or a prominent notice on our platform at least 30 days before the changes take effect. Continued use of FounderOS after changes constitutes acceptance of the updated policy.</p>' },
    ]}
  />
}

export function Terms() {
  return <LegalLayout
    title="Terms of Service"
    lastUpdated="January 1, 2025"
    sections={[
      { title: 'Acceptance of Terms', content: '<p>By accessing or using FounderOS ("the Platform"), you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree to these terms, please do not use the Platform. These Terms constitute a legally binding agreement between you and FounderOS Inc.</p>' },
      { title: 'Description of Service', content: '<p>FounderOS is an all-in-one business operating system for Gen Z entrepreneurs, providing tools including Idea Lab, Build Mode, Money Hub, Team & Hire, Growth Engine, and Founder School. We reserve the right to modify, suspend, or discontinue any part of the service at any time with reasonable notice.</p>' },
      { title: 'Account Registration', content: '<p>To use FounderOS, you must create an account. You agree to:</p><ul style="padding-left:20px;margin-top:10px;line-height:2.2"><li>Provide accurate, complete, and current information</li><li>Maintain the security of your password</li><li>Not share your account with others</li><li>Notify us immediately of any unauthorized access</li><li>Be responsible for all activities under your account</li></ul><p style="margin-top:12px">You must be at least 13 years old to create an account. If you are under 18, you represent that your parent or guardian has reviewed and agreed to these Terms.</p>' },
      { title: 'Acceptable Use', content: '<p>You agree to use FounderOS only for lawful purposes. You must not:</p><ul style="padding-left:20px;margin-top:10px;line-height:2.2"><li>Violate any applicable laws or regulations</li><li>Infringe on the intellectual property rights of others</li><li>Transmit spam, malware, or harmful code</li><li>Attempt to gain unauthorized access to any part of the Platform</li><li>Use the Platform to engage in fraudulent activities</li><li>Harass, abuse, or harm other users</li><li>Scrape or copy Platform content without permission</li></ul>' },
      { title: 'Payment Terms', content: '<p><strong>Subscription Fees:</strong> Paid plans are billed monthly or annually in advance. Prices are displayed in your selected currency.</p><p style="margin-top:10px"><strong>Free Trial:</strong> We offer a 14-day free trial for Pro and Scale plans. No credit card required to start.</p><p style="margin-top:10px"><strong>Refunds:</strong> We offer a 7-day money-back guarantee on all paid plans. Contact support@founderos.com within 7 days of purchase.</p><p style="margin-top:10px"><strong>Price Changes:</strong> We will provide 30 days notice before changing subscription prices.</p>' },
      { title: 'Intellectual Property', content: '<p><strong>Our Content:</strong> FounderOS and its original content, features, and functionality are owned by FounderOS Inc. and protected by international copyright, trademark, and other laws.</p><p style="margin-top:10px"><strong>Your Content:</strong> You retain ownership of all content you create using FounderOS. By uploading content, you grant us a limited license to store and display it solely to provide the service to you.</p>' },
      { title: 'Disclaimers', content: '<p>FounderOS is provided "as is" without warranties of any kind. We do not guarantee that:</p><ul style="padding-left:20px;margin-top:10px;line-height:2.2"><li>The service will be uninterrupted or error-free</li><li>Business advice or Idea Lab scores will result in business success</li><li>Financial projections will be accurate</li></ul><p style="margin-top:12px">FounderOS is a tool, not a guarantee of income. Business success depends on many factors outside our control.</p>' },
      { title: 'Limitation of Liability', content: '<p>To the maximum extent permitted by law, FounderOS shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, or business opportunities, arising out of your use of the Platform.</p><p style="margin-top:10px">Our total liability to you for any claims arising from these Terms shall not exceed the amount you paid us in the 3 months preceding the claim.</p>' },
      { title: 'Termination', content: '<p>We may suspend or terminate your account if you violate these Terms. You may cancel your account at any time from your account settings. Upon termination, your right to use the Platform ceases immediately, and we may delete your data after a 30-day grace period.</p>' },
      { title: 'Governing Law', content: '<p>These Terms shall be governed by the laws of the State of Delaware, USA, without regard to conflict of law provisions. Any disputes shall be resolved through binding arbitration, except that either party may seek injunctive relief in court for intellectual property violations.</p>' },
      { title: 'Changes to Terms', content: '<p>We reserve the right to modify these Terms at any time. We will notify you of material changes via email or in-app notification at least 30 days in advance. Your continued use of FounderOS after changes take effect constitutes your acceptance of the revised Terms.</p>' },
    ]}
  />
}
