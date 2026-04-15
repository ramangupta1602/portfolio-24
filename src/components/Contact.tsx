'use client'
import { useEffect, useRef, useState } from 'react'

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.12 })
    ref.current?.querySelectorAll('.fade-in').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) {
      alert('Please fill in all required fields.')
      return
    }
    const mailto = `mailto:ramangupta1602@gmail.com?subject=${encodeURIComponent(form.subject || 'Portfolio Contact')}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`
    window.location.href = mailto
    setSent(true)
  }

  return (
    <section id="contact" ref={ref} className="contact-section">
      <div className="section-container" style={{ maxWidth: 700 }}>
        <div className="section-heading">
          <span />
          Say hello
        </div>
        <h2 className="fade-in section-title" style={{ marginBottom: '1rem' }}>
          Get In Touch
        </h2>
        <p className="fade-in contact-info">
          📧 ramangupta1602@gmail.com &nbsp;·&nbsp; 📱 7580867334 &nbsp;·&nbsp; 📍 New Delhi
        </p>

        <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          <div className="contact-grid">
            <div>
              <label className="contact-label">Your Name</label>
              <input
                className="contact-input"
                placeholder="John Doe"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                onFocus={e => e.currentTarget.style.borderColor = '#4fffb0'}
                onBlur={e => e.currentTarget.style.borderColor = '#1e2d45'}
              />
            </div>
            <div>
              <label className="contact-label">Your Email</label>
              <input
                className="contact-input"
                type="email"
                placeholder="john@example.com"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                onFocus={e => e.currentTarget.style.borderColor = '#4fffb0'}
                onBlur={e => e.currentTarget.style.borderColor = '#1e2d45'}
              />
            </div>
          </div>
          <div>
            <label className="contact-label">Subject</label>
            <input
              className="contact-input"
              placeholder="Project discussion, job opportunity…"
              value={form.subject}
              onChange={e => setForm({ ...form, subject: e.target.value })}
              onFocus={e => e.currentTarget.style.borderColor = '#4fffb0'}
              onBlur={e => e.currentTarget.style.borderColor = '#1e2d45'}
            />
          </div>
          <div>
            <label className="contact-label">Message</label>
            <textarea
              className="contact-input"
              style={{ minHeight: 130, resize: 'vertical' }}
              placeholder="Tell me about your project or opportunity…"
              value={form.message}
              onChange={e => setForm({ ...form, message: e.target.value })}
              onFocus={e => e.currentTarget.style.borderColor = '#4fffb0'}
              onBlur={e => e.currentTarget.style.borderColor = '#1e2d45'}
            />
          </div>
          <button
            className="contact-button"
            onClick={handleSubmit}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)'; (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 12px 30px rgba(78,255,176,0.3)' }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.transform = ''; (e.currentTarget as HTMLButtonElement).style.boxShadow = '' }}
          >
            Send Message →
          </button>
          {sent && (
            <div style={{
              background: 'rgba(78,255,176,0.08)', border: '1px solid rgba(78,255,176,0.3)',
              color: '#4fffb0', padding: '1.2rem', borderRadius: 10,
              textAlign: 'center', fontWeight: 600
            }}>
              ✓ Message sent! Raman will get back to you soon.
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
