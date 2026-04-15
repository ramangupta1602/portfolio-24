'use client'
import { useEffect, useRef } from 'react'

const experiences = [
  {
    role: 'React Native Developer',
    company: 'Zelhus Consultants',
    duration: '3.5+ Years · Janakpuri West, New Delhi',
    bullets: [
      'Designed and developed key screens: Splash, Onboarding, Sign Up/Sign In, and Profile.',
      'Integrated home dashboard with real-time location tracking displayed in the header.',
      'Built pharmacy screen for browsing medication and health products.',
      'Utilized Redux Toolkit and RTK Query for efficient state management and API handling.',
      'Enabled users to add addresses, improving app functionality for personalized services.',
    ]
  },
  {
    role: 'Software Development Intern',
    company: 'Numeric Infosystem Pvt Ltd.',
    duration: 'Dec 2021 – Jun 2022 · Gwalior, India',
    bullets: [
      'Implemented user authentication with Google Authenticator and Firebase.',
      'Enhanced state management for dynamic Add to Cart functionality using Redux.',
      'Converted HTML files to React and used Bootstrap for modern web development.',
    ]
  }
]

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.12 })
    ref.current?.querySelectorAll('.fade-in').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="experience" ref={ref} style={{ padding: '6rem 4rem' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#4fffb0', fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.8rem' }}>
          <span style={{ width: 20, height: 1.5, background: '#4fffb0', display: 'inline-block' }} />
          Where I&apos;ve worked
        </div>
        <h2 className="fade-in" style={{ fontFamily: 'Syne,sans-serif', fontSize: 'clamp(2rem,3.5vw,3rem)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: '3rem' }}>
          Experience
        </h2>
        {experiences.map((exp, i) => (
          <div key={exp.company} className="fade-in exp-card" style={{ animationDelay: `${i * 0.1}s`, marginBottom: '1.5rem' }}>
            <div style={{ fontFamily: 'Syne,sans-serif', fontSize: '1.15rem', fontWeight: 700 }}>{exp.role}</div>
            <div style={{ color: '#4fffb0', fontSize: '0.9rem', fontWeight: 600, marginTop: '0.3rem' }}>{exp.company}</div>
            <div style={{ color: '#8892a4', fontSize: '0.8rem', marginTop: '0.2rem', fontWeight: 500 }}>{exp.duration}</div>
            <ul style={{ marginTop: '1rem', paddingLeft: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {exp.bullets.map(b => (
                <li key={b} style={{ color: '#8892a4', fontSize: '0.9rem', lineHeight: 1.6, paddingLeft: '1.2rem', position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 0, color: '#4fffb0', fontSize: '0.8rem' }}>→</span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <style>{`
        .exp-card {
          background: #0d1929;
          border: 1px solid #1e2d45;
          border-radius: 16px;
          padding: 2rem;
          position: relative;
          overflow: hidden;
          transition: border-color 0.25s;
        }
        .exp-card::before {
          content: '';
          position: absolute;
          left: 0; top: 0; bottom: 0;
          width: 3px;
          background: linear-gradient(to bottom, #4fffb0, #00bfff);
        }
        .exp-card:hover { border-color: rgba(78,255,176,0.3); }
      `}</style>
    </section>
  )
}
