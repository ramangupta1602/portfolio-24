'use client'
import { useEffect, useRef } from 'react'

const skills = [
  'JavaScript', 'TypeScript', 'React Native', 'React',
  'Redux Toolkit', 'RTK Query', 'MobX', 'REST API',
  'GraphQL', 'TailwindCSS', 'Bootstrap', 'HTML5 & CSS3',
  'Git', 'Firebase', 'Figma', 'Context API'
]

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.12 })
    ref.current?.querySelectorAll('.fade-in').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="skills" ref={ref} style={{ background: '#0d1320', padding: '6rem 4rem' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#4fffb0', fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.8rem' }}>
          <span style={{ width: 20, height: 1.5, background: '#4fffb0', display: 'inline-block' }} />
          What I know
        </div>
        <h2 className="fade-in" style={{ fontFamily: 'Syne,sans-serif', fontSize: 'clamp(2rem,3.5vw,3rem)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: '3rem' }}>
          Skills & Technologies
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px,1fr))', gap: '1rem' }}>
          {skills.map((skill, i) => (
            <div
              key={skill}
              className="fade-in skill-chip"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .skill-chip {
          background: #0d1929;
          border: 1px solid #1e2d45;
          border-radius: 10px;
          padding: 0.9rem 1rem;
          text-align: center;
          font-size: 0.85rem;
          font-weight: 600;
          color: #8892a4;
          transition: all 0.25s;
          cursor: default;
        }
        .skill-chip:hover {
          border-color: #4fffb0;
          color: #4fffb0;
          transform: translateY(-3px);
          background: rgba(78,255,176,0.05);
          box-shadow: 0 8px 20px rgba(78,255,176,0.1);
        }
      `}</style>
    </section>
  )
}
