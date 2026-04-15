'use client'
import Image from 'next/image'

export default function Hero() {
  return (
    <section id="about" className="hero-section">
      {/* Background */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 60% 60% at 70% 50%, rgba(74,255,176,0.06) 0%, transparent 70%), radial-gradient(ellipse 40% 40% at 30% 80%, rgba(162,89,255,0.06) 0%, transparent 60%)'
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(78,255,176,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(78,255,176,0.03) 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }} />
      {/* Floating blobs */}
      <div style={{
        position: 'absolute', width: 300, height: 300, borderRadius: '50%',
        background: 'rgba(78,255,176,0.06)', top: '20%', right: '10%',
        filter: 'blur(80px)', animation: 'float 8s ease-in-out infinite'
      }} />
      <div style={{
        position: 'absolute', width: 200, height: 200, borderRadius: '50%',
        background: 'rgba(162,89,255,0.06)', bottom: '30%', left: '5%',
        filter: 'blur(80px)', animation: 'float 8s ease-in-out infinite', animationDelay: '3s'
      }} />
      <style>{`
        @keyframes float {
          0%,100%{transform:translateY(0) scale(1)}
          50%{transform:translateY(-30px) scale(1.05)}
        }
        @keyframes fadeUp {
          from{opacity:0;transform:translateY(24px)}
          to{opacity:1;transform:translateY(0)}
        }
        @keyframes pulseDot {
          0%,100%{opacity:1}
          50%{opacity:0.3}
        }
        .hero-title-grad {
          background: linear-gradient(135deg, #4fffb0, #00bfff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .btn-primary-hero:hover { transform: translateY(-2px); box-shadow: 0 12px 30px rgba(78,255,176,0.3); }
        .btn-outline-hero:hover { border-color: #4fffb0 !important; color: #4fffb0 !important; transform: translateY(-2px); }
      `}</style>

      <div className="hero-grid">
        <div>
          {/* Tag */}
          <div className="hero-tag"
            style={{ animation: 'fadeUp 0.6s ease both' }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#4fffb0', animation: 'pulseDot 2s infinite', display: 'inline-block' }} />
            Available for Projects
          </div>

          <h1 style={{
            fontFamily: 'Syne, sans-serif', fontSize: 'clamp(3rem,5vw,5rem)',
            fontWeight: 800, lineHeight: 1.05, letterSpacing: '-0.03em',
            animation: 'fadeUp 0.6s 0.1s ease both'
          }}>
            Raman<br />
            <span className="hero-title-grad">Gupta</span>
          </h1>

          <p className="hero-copy-text" style={{ animation: 'fadeUp 0.6s 0.2s ease both' }}>
            React Native Developer with 3.5+ years crafting scalable mobile & web apps.
            Proficient in TypeScript, Redux Toolkit, and seamless API integration.
          </p>

          <div className="hero-buttons" style={{ animation: 'fadeUp 0.6s 0.3s ease both' }}>
            <a
              href="#contact"
              onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="btn-primary-hero"
            >
              Get In Touch
            </a>
            <a
              href="/RamanGupta_Resume.pdf"
              download
              className="btn-outline-hero"
            >
              ⬇ Download Resume
            </a>
          </div>

          {/* Stats */}
          <div className="hero-stats" style={{ animation: 'fadeUp 0.6s 0.35s ease both' }}>
            {[['3.5+', 'Years Exp'], ['8+', 'Projects'], ['5+', 'Tech Stacks']].map(([num, label]) => (
              <div key={label} className="hero-stat">
                <span style={{ display: 'block', fontFamily: 'Syne,sans-serif', fontSize: '2rem', fontWeight: 800, color: '#4fffb0' }}>{num}</span>
                <span style={{ display: 'block', fontSize: '0.78rem', color: '#8892a4', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: '0.2rem' }}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Photo */}
        <div className="hero-photo-wrapper">
          <div className="hero-photo-frame" />
          <div className="hero-photo-frame-secondary" />
          <div className="hero-photo-card">
            <Image
              src="/photo.jpg"
              alt="Raman Gupta"
              fill
              style={{ objectFit: 'cover', objectPosition: 'center top', filter: 'contrast(1.05)' }}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
