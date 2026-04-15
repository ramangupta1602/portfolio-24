'use client'

const links = ['About', 'Skills', 'Experience', 'Projects', 'Contact']

export default function Navbar() {
  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      padding: '1.2rem 4rem', display: 'flex', justifyContent: 'space-between',
      alignItems: 'center', backdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(78,255,176,0.08)',
      background: 'rgba(6,10,18,0.7)'
    }}>
      <div style={{
        fontFamily: 'Syne, sans-serif', fontSize: '1.4rem',
        fontWeight: 800, color: '#4fffb0', letterSpacing: '-0.02em'
      }}>RG.</div>
      <ul style={{ display: 'flex', gap: '2.5rem', listStyle: 'none' }}>
        {links.map(link => (
          <li key={link}>
            <button
              onClick={() => scrollTo(link)}
              style={{
                background: 'none', border: 'none', color: '#8892a4',
                fontSize: '0.85rem', fontWeight: 500, letterSpacing: '0.08em',
                textTransform: 'uppercase', cursor: 'none', transition: 'color 0.2s',
                fontFamily: 'Space Grotesk, sans-serif'
              }}
              onMouseEnter={e => (e.currentTarget.style.color = '#4fffb0')}
              onMouseLeave={e => (e.currentTarget.style.color = '#8892a4')}
            >
              {link}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
