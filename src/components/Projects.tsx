'use client'
import { useEffect, useRef } from 'react'

const projects = [
  {
    icon: '🏥',
    title: 'Cosmo Health App',
    tags: ['TypeScript', 'React Native', 'RTK Query'],
    desc: 'Health app with real-time location tracking, pharmacy screen, and personalized address services. Full onboarding & auth flows.'
  },
  {
    icon: '🛍️',
    title: 'Shop.Box (Germany)',
    tags: ['React Native', 'Redux Toolkit', 'i18n'],
    desc: 'QR code scanner, biometric authentication (Fingerprint & Face ID), and multi-language support (English / German).'
  },
  {
    icon: '⛳',
    title: 'Gibby Golf',
    tags: ['React Native', 'Context API', 'TailwindCSS'],
    desc: 'Gaming app with Figma-based responsive UI, player CRUD management, and efficient Context API state handling.'
  },
  {
    icon: '🩺',
    title: 'Viking Health',
    tags: ['React Native', 'GraphQL', 'MobX'],
    desc: 'Doctor consultation app with Zoom integration, YouTube health content, and real-time push notification alerts.'
  },
  {
    icon: '⚽',
    title: 'Fozzy Football',
    tags: ['React Native', 'Redux', 'Firebase'],
    desc: 'Cross-platform gaming app with Firebase Crashlytics, multilingual support, deployed on Android & iOS stores.'
  },
  {
    icon: '📦',
    title: 'Portar (E-commerce)',
    tags: ['React Native', 'AR / 3D', 'Deep Linking'],
    desc: 'Full-featured e-commerce app with 3D model viewer in AR, file uploads, push notifications, and deep linking support.'
  },
  {
    icon: '💊',
    title: 'Potluck',
    tags: ['React Native', 'Redux', 'REST API'],
    desc: 'E-commerce app with HOC patterns, location-based services, and Play Store compliance. Upgraded to latest React Native.'
  },
  {
    icon: '🌐',
    title: 'Zelhus Website',
    tags: ['React', 'JavaScript', 'reCAPTCHA'],
    desc: 'Fully responsive company website with Offer Strip, Quantity Selector, and reCAPTCHA for enhanced security.'
  }
]

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.08 })
    ref.current?.querySelectorAll('.fade-in').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="projects" ref={ref} style={{ background: '#0d1320', padding: '6rem 4rem' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#4fffb0', fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.8rem' }}>
          <span style={{ width: 20, height: 1.5, background: '#4fffb0', display: 'inline-block' }} />
          What I&apos;ve built
        </div>
        <h2 className="fade-in" style={{ fontFamily: 'Syne,sans-serif', fontSize: 'clamp(2rem,3.5vw,3rem)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: '3rem' }}>
          Projects
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px,1fr))', gap: '1.5rem' }}>
          {projects.map((p, i) => (
            <div key={p.title} className="fade-in proj-card" style={{ animationDelay: `${i * 0.06}s` }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>{p.icon}</div>
              <div style={{ fontFamily: 'Syne,sans-serif', fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem' }}>{p.title}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1rem' }}>
                {p.tags.map(t => (
                  <span key={t} style={{
                    background: 'rgba(78,255,176,0.08)', border: '1px solid rgba(78,255,176,0.15)',
                    color: '#4fffb0', padding: '0.2rem 0.6rem', borderRadius: 100,
                    fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.04em'
                  }}>{t}</span>
                ))}
              </div>
              <p style={{ color: '#8892a4', fontSize: '0.87rem', lineHeight: 1.7 }}>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .proj-card {
          background: #0d1929;
          border: 1px solid #1e2d45;
          border-radius: 16px;
          padding: 1.8rem;
          transition: all 0.25s;
          position: relative;
          overflow: hidden;
        }
        .proj-card::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(78,255,176,0.03), transparent);
          opacity: 0;
          transition: opacity 0.25s;
        }
        .proj-card:hover {
          border-color: rgba(78,255,176,0.3);
          transform: translateY(-4px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.3);
        }
        .proj-card:hover::after { opacity: 1; }
      `}</style>
    </section>
  )
}
