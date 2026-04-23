import { Link } from 'react-router-dom'
import './page.css'
import './About.css'

const approach = [
  { icon: '💡', step: '01', title: 'Design Smart', desc: 'Practical, ground-tested designs that balance performance with cost-efficiency for every site condition.' },
  { icon: '🔧', step: '02', title: 'Execute Precisely', desc: 'Strict adherence to timelines, quality standards, and government norms throughout construction.' },
  { icon: '✅', step: '03', title: 'Deliver Reliably', desc: 'End-to-end accountability from concept through commissioning, training, and final handover.' },
]

const coreValues = [
  { icon: '🎯', title: 'Result-Oriented', desc: 'Every decision is driven by measurable outcomes and client satisfaction.' },
  { icon: '🔍', title: 'Technical Depth', desc: 'Deep domain expertise in STP design, process engineering, and compliance.' },
  { icon: '🤝', title: 'Accountability', desc: 'We own the outcome — from first drawing to final commissioning.' },
  { icon: '⚡', title: 'Efficiency', desc: 'Optimized workflows that reduce cost without compromising quality.' },
]

const milestones = [
  { year: '2018', event: 'Company founded with focus on STP consultancy' },
  { year: '2020', event: 'First turnkey STP project executed in Madhya Pradesh' },
  { year: '2022', event: 'Expanded to MBBR & SBR technology implementations' },
  { year: '2024', event: '6+ active projects running simultaneously across MP' },
]

function About() {
  return (
    <div className="page">
      <div className="page-hero about-hero">
        <div className="container">
          <span className="section-label">Who We Are</span>
          <h1>About Us</h1>
          <p>Specialized infrastructure firm delivering reliable, compliant, and efficient STP solutions</p>
        </div>
      </div>

      {/* Intro Split Section */}
      <section className="about-intro-section">
        <div className="container">
          <div className="about-intro-grid">
            <div className="about-intro-text">
              <span className="section-label">Our Story</span>
              <h2 style={{ textAlign: 'left' }}>Built on <span>Expertise</span> &amp; Ground Experience</h2>
              <p>We are a specialized infrastructure firm focused on Sewage Treatment Plant (STP) consultancy and turnkey execution across municipal and industrial sectors.</p>
              <p>With deep expertise in modern treatment technologies like SBR, MBBR, and hybrid systems, we deliver solutions that are not just compliant — but optimized for operational efficiency and lifecycle cost.</p>
              <Link to="/contact" className="btn btn-primary" style={{ marginTop: '1rem' }}>Work With Us →</Link>
            </div>
            <div className="about-stats-panel">
              {[
                { value: '6+', label: 'Active Projects' },
                { value: '10 MLD', label: 'Max Capacity' },
                { value: '4+', label: 'Technologies' },
                { value: '100%', label: 'Compliance Rate' },
              ].map(({ value, label }) => (
                <div className="about-stat" key={label}>
                  <div className="about-stat-value">{value}</div>
                  <div className="about-stat-label">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="core-values-section">
        <div className="container">
          <div className="section-center">
            <span className="section-label">What Drives Us</span>
            <h2>Our Core <span>Values</span></h2>
          </div>
          <div className="values-grid">
            {coreValues.map(({ icon, title, desc }) => (
              <div className="value-card" key={title}>
                <div className="value-icon">{icon}</div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach Timeline */}
      <section className="approach-section">
        <div className="container">
          <div className="section-center">
            <span className="section-label">How We Work</span>
            <h2>Our <span>Approach</span></h2>
            <p className="section-subtitle">A proven three-step process that ensures quality at every stage.</p>
          </div>
          <div className="approach-timeline">
            {approach.map(({ icon, step, title, desc }, i) => (
              <div className="timeline-item" key={step}>
                <div className="timeline-left">
                  <div className="timeline-node">
                    <span>{step}</span>
                  </div>
                  {i < approach.length - 1 && <div className="timeline-line" />}
                </div>
                <div className="timeline-card">
                  <div className="timeline-icon">{icon}</div>
                  <div>
                    <h3>{title}</h3>
                    <p>{desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="milestones-section">
        <div className="container">
          <div className="section-center">
            <span className="section-label">Our Journey</span>
            <h2>Key <span>Milestones</span></h2>
          </div>
          <div className="milestones-track">
            {milestones.map(({ year, event }) => (
              <div className="milestone" key={year}>
                <div className="milestone-year">{year}</div>
                <div className="milestone-dot" />
                <div className="milestone-event">{event}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="leadership-section">
        <div className="container">
          <div className="section-center">
            <span className="section-label">Leadership</span>
            <h2>Meet the <span>Team</span></h2>
          </div>
          <div className="leaders-grid">
            {[
              { initials: 'AW', name: 'Amit Wagh', role: 'Director / Partner', color: '#2563eb', expertise: ['STP Design', 'Project Management', 'Government Compliance'] },
              { initials: 'BN', name: 'Bhupendra Nimare', role: 'Director / Partner', color: '#0891b2', expertise: ['Turnkey Execution', 'Civil Engineering', 'Process Engineering'] },
            ].map(({ initials, name, role, color, expertise }) => (
              <div className="leader-card" key={name}>
                <div className="leader-avatar" style={{ background: `linear-gradient(135deg, ${color}, ${color}99)` }}>{initials}</div>
                <h3>{name}</h3>
                <p className="leader-role">{role}</p>
                <div className="leader-divider" />
                <div className="leader-expertise">
                  {expertise.map(e => <span key={e}>{e}</span>)}
                </div>
              </div>
            ))}
          </div>
          <p className="leadership-note">
            Driven by technical expertise and execution-focused leadership, the firm is committed
            to delivering reliable and scalable wastewater solutions across India.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta-section">
        <div className="container">
          <div className="about-cta-inner">
            <div>
              <h2 style={{ color: '#fff', textAlign: 'left', marginBottom: '0.5rem' }}>Ready to discuss your project?</h2>
              <p>Our team is available to provide expert guidance and tailored solutions.</p>
            </div>
            <div className="about-cta-buttons">
              <Link to="/contact" className="btn btn-white">Get in Touch →</Link>
              <Link to="/services" className="btn btn-secondary-light">Our Services</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
