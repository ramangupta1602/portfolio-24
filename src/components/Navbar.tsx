'use client'
import { useState } from 'react'

const links = ['About', 'Skills', 'Experience', 'Projects', 'Contact']

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className="site-navbar">
      <div className="site-brand">RG.</div>
      <button
        type="button"
        className="mobile-menu-button"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(prev => !prev)}
      >
        <span />
        <span />
        <span />
      </button>
      <ul className={`site-nav-links ${menuOpen ? 'open' : ''}`}>
        {links.map(link => (
          <li key={link}>
            <button
              className="nav-button"
              onClick={() => {
                scrollTo(link)
                setMenuOpen(false)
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
