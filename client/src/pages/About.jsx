import { Link } from 'react-router-dom'
import './page.css'
import './About.css'

const approach = [
  { icon: '💡', step: '01', title: 'Design Smart', desc: 'Practical, ground-tested designs that balance performance with cost-efficiency.' },
  { icon: '🔧', step: '02', title: 'Execute Precisely', desc: 'Strict adherence to timelines, quality standards, and government norms.' },
  { icon: '✅', step: '03', title: 'Deliver Reliably', desc: 'End-to-end accountability from concept through commissioning and handover.' },
]

function About() {
  return (
    <div className="page">
      <div className="page-hero">
        <div className="container">
          <span className="section-label">Who We Are</span>
          <h1>About Us</h1>
          <p>Specialized infrastructure firm delivering reliable STP solutions</p>
        </div>
      </div>

      <div className="page-content">
        <div className="container">
          <div className="about-intro">
            <p>
              We are a specialized infrastructure firm focused on Sewage Treatment Plant (STP)
              consultancy and turnkey execution across municipal and industrial sectors.
            </p>
            <p>
              With deep expertise in modern treatment technologies like SBR, MBBR, and hybrid systems,
              we deliver solutions that are not just compliant — but optimized for operational efficiency
              and lifecycle cost.
            </p>
          </div>

          <div className="approach-section">
            <div className="section-center">
              <span className="section-label">Our Process</span>
              <h2>Our <span>Approach</span></h2>
            </div>
            <div className="approach-grid">
              {approach.map(({ icon, step, title, desc }) => (
                <div className="approach-item" key={step}>
                  <div className="approach-step">{step}</div>
                  <span className="approach-icon">{icon}</span>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="leadership-section">
            <div className="section-center">
              <span className="section-label">Leadership</span>
              <h2>Meet the <span>Team</span></h2>
            </div>
            <div className="leaders-grid">
              {[
                { initials: 'AW', name: 'Amit Wagh', role: 'Director / Partner', color: '#2563eb' },
                { initials: 'BN', name: 'Bhupendra Nimare', role: 'Director / Partner', color: '#0891b2' },
              ].map(({ initials, name, role, color }) => (
                <div className="leader-card" key={name}>
                  <div className="leader-avatar" style={{ background: color }}>{initials}</div>
                  <h3>{name}</h3>
                  <p>{role}</p>
                  <div className="leader-divider" />
                  <span className="leader-tag">STP Expert</span>
                </div>
              ))}
            </div>
            <p className="leadership-note">
              Driven by technical expertise and execution-focused leadership, the firm is committed
              to delivering reliable and scalable wastewater solutions.
            </p>
          </div>

          <div className="about-cta">
            <Link to="/contact" className="btn btn-primary">Get in Touch →</Link>
            <Link to="/services" className="btn btn-secondary">Our Services</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
