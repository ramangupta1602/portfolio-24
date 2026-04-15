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

  const inputStyle = {
    background: '#0d1929', border: '1px solid #1e2d45', borderRadius: 10,
    padding: '0.9rem 1.1rem', color: '#f0f4ff', fontFamily: 'Space Grotesk, sans-serif',
    fontSize: '0.95rem', outline: 'none', width: '100%',
    transition: 'border-color 0.2s'
  }
  const labelStyle = {
    fontSize: '0.82rem', fontWeight: 600 as const, color: '#8892a4',
    letterSpacing: '0.06em', textTransform: 'uppercase' as const, display: 'block', marginBottom: '0.4rem'
  }

  return (
    <section id="contact" ref={ref} style={{ background: '#0d1320', padding: '6rem 4rem' }}>
      <div style={{ maxWidth: 700, margin: '0 auto' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#4fffb0', fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.8rem' }}>
          <span style={{ width: 20, height: 1.5, background: '#4fffb0', display: 'inline-block' }} />
          Say hello
        </div>
        <h2 className="fade-in" style={{ fontFamily: 'Syne,sans-serif', fontSize: 'clamp(2rem,3.5vw,3rem)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: '1rem' }}>
          Get In Touch
        </h2>
        <p className="fade-in" style={{ color: '#8892a4', marginBottom: '2rem', fontSize: '0.95rem', lineHeight: 1.7 }}>
          📧 ramangupta1602@gmail.com &nbsp;·&nbsp; 📱 7580867334 &nbsp;·&nbsp; 📍 New Delhi
        </p>

        <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }}>
            <div>
              <label style={labelStyle}>Your Name</label>
              <input style={inputStyle} placeholder="John Doe" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                onFocus={e => e.target.style.borderColor = '#4fffb0'}
                onBlur={e => e.target.style.borderColor = '#1e2d45'} />
            </div>
            <div>
              <label style={labelStyle}>Your Email</label>
              <input style={inputStyle} type="email" placeholder="john@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                onFocus={e => e.target.style.borderColor = '#4fffb0'}
                onBlur={e => e.target.style.borderColor = '#1e2d45'} />
            </div>
          </div>
          <div>
            <label style={labelStyle}>Subject</label>
            <input style={inputStyle} placeholder="Project discussion, job opportunity…" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })}
              onFocus={e => e.target.style.borderColor = '#4fffb0'}
              onBlur={e => e.target.style.borderColor = '#1e2d45'} />
          </div>
          <div>
            <label style={labelStyle}>Message</label>
            <textarea style={{ ...inputStyle, minHeight: 130, resize: 'vertical' }} placeholder="Tell me about your project or opportunity…" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
              onFocus={e => e.target.style.borderColor = '#4fffb0'}
              onBlur={e => e.target.style.borderColor = '#1e2d45'} />
          </div>
          <button
            onClick={handleSubmit}
            style={{
              background: '#4fffb0', color: '#060a12', border: 'none', borderRadius: 10,
              padding: '1rem 2rem', fontFamily: 'Space Grotesk, sans-serif',
              fontSize: '1rem', fontWeight: 700, cursor: 'none', transition: 'all 0.2s', marginTop: '0.5rem'
            }}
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
