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
    <section id="skills" ref={ref} className="skills-section">
      <div className="section-container">
        <div className="section-heading">
          <span />
          What I know
        </div>
        <h2 className="fade-in section-title">
          Skills & Technologies
        </h2>
        <div className="skill-grid">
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
    </section>
  )
}
