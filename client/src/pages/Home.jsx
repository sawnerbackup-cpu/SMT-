import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import './page.css'
import './Home.css'

const stats = [
  { value: 6, suffix: '+', label: 'Active Projects' },
  { value: 10, suffix: ' MLD', label: 'Max Capacity' },
  { value: 4, suffix: '+', label: 'Technologies' },
  { value: 100, suffix: '%', label: 'Compliance Rate' },
]

function useCountUp(target, duration = 1800, start = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!start) return
    let startTime = null
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      setCount(Math.floor(progress * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [target, duration, start])
  return count
}

function StatCard({ value, suffix, label, animate }) {
  const count = useCountUp(value, 1600, animate)
  return (
    <div className="stat-card">
      <div className="stat-value">{count}{suffix}</div>
      <div className="stat-label">{label}</div>
    </div>
  )
}

const heroImages = [
  'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1600&q=80',
  'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80',
  'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=1600&q=80',
  'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1600&q=80',
]

function Home() {
  const statsRef = useRef(null)
  const [statsVisible, setStatsVisible] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStatsVisible(true) },
      { threshold: 0.3 }
    )
    if (statsRef.current) observer.observe(statsRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % heroImages.length)
    }, 3500)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="page">
      {/* Hero */}
      <section className="hero">
        {/* Slideshow images */}
        {heroImages.map((img, i) => (
          <div
            key={i}
            className={`hero-slide ${i === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url(${img})` }}
          />
        ))}
        <div className="hero-overlay" />
        <div className="container hero-content">
          <div className="hero-badge">🌊 Trusted STP Specialists</div>
          <h1>End-to-End Sewage<br /><span>Treatment Plant Solutions</span></h1>
          <p className="hero-sub">From Concept to Commissioning · 0.5 MLD to 10 MLD</p>
          <p className="hero-desc">
            We design, engineer, and execute high-performance STPs with a focus on compliance,
            efficiency, and long-term reliability.
          </p>
          <div className="cta-buttons">
            <Link to="/contact" className="btn btn-primary">Get a Consultation →</Link>
            <Link to="/projects" className="btn btn-white">View Our Projects</Link>
          </div>
        </div>
        {/* Slide dots */}
        <div className="hero-dots">
          {heroImages.map((_, i) => (
            <button
              key={i}
              className={`hero-dot ${i === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(i)}
            />
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section" ref={statsRef}>
        <div className="container">
          <div className="stats-grid">
            {stats.map((s, i) => (
              <StatCard key={i} {...s} animate={statsVisible} />
            ))}
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="home-summary">
        <div className="container">
          <div className="section-center">
            <span className="section-label">What We Offer</span>
            <h2>Comprehensive <span>STP Solutions</span></h2>
            <p className="section-subtitle">From feasibility studies to full commissioning — we handle every phase with precision.</p>
          </div>
          <div className="summary-grid">
            {[
              { icon: '🏗️', title: 'STP Consultancy', desc: 'Feasibility studies, DPR preparation, technology selection, and government approvals.', to: '/services' },
              { icon: '⚙️', title: 'Turnkey Execution', desc: 'End-to-end project management from civil works to commissioning and handover.', to: '/services' },
              { icon: '🔬', title: 'Modern Technologies', desc: 'SBR, MBBR, ASP and hybrid systems for optimal treatment performance.', to: '/technologies' },
              { icon: '📍', title: 'Ongoing Projects', desc: 'Active STP projects across Madhya Pradesh — Dhamnod, Thandla, Shamgarh & more.', to: '/projects' },
            ].map(({ icon, title, desc, to }) => (
              <div className="summary-card" key={title}>
                <div className="summary-icon">{icon}</div>
                <h3>{title}</h3>
                <p>{desc}</p>
                <Link to={to} className="card-link">Learn More →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="why-us-home">
        <div className="container">
          <div className="why-inner">
            <div className="why-text">
              <span className="section-label">Why Choose Us</span>
              <h2 style={{ textAlign: 'left' }}>Built on <span>Execution</span>,<br />Not Just Consulting</h2>
              <p className="why-desc">We don't just advise — we build. Our team brings hands-on experience in government STP projects with end-to-end accountability.</p>
              <ul className="benefits-list">
                {[
                  'Strong execution capability (not just consultants)',
                  'Hands-on experience in government STP projects',
                  'Focus on timely delivery and cost control',
                  'Practical designs that work on ground',
                  'End-to-end responsibility from design to commissioning',
                ].map((b, i) => (
                  <li key={i}><span className="check">✓</span>{b}</li>
                ))}
              </ul>
              <Link to="/about" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>About Us →</Link>
            </div>
            <div className="why-visual">
              <div className="visual-card vc-1">
                <div className="vc-icon">🏆</div>
                <div>
                  <strong>Government Certified</strong>
                  <p>Compliant with all norms</p>
                </div>
              </div>
              <div className="visual-card vc-2">
                <div className="vc-icon">⚡</div>
                <div>
                  <strong>Fast Execution</strong>
                  <p>On-time delivery guaranteed</p>
                </div>
              </div>
              <div className="visual-card vc-3">
                <div className="vc-icon">🌱</div>
                <div>
                  <strong>Eco-Friendly</strong>
                  <p>Sustainable treatment solutions</p>
                </div>
              </div>
              <div className="visual-card vc-4">
                <div className="vc-icon">🔧</div>
                <div>
                  <strong>Full Support</strong>
                  <p>Training & handover included</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="container">
          <h2 style={{ color: '#fff' }}>Ready to Start Your STP Project?</h2>
          <p>Talk to our experts and get a tailored solution for your requirements.</p>
          <Link to="/contact" className="btn btn-white">Get a Free Consultation →</Link>
        </div>
      </section>
    </div>
  )
}

export default Home
