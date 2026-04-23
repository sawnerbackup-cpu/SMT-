import { useState } from 'react'
import { Link } from 'react-router-dom'
import './page.css'
import './Services.css'

const services = [
  {
    id: 'consultancy',
    icon: '📋',
    title: 'STP Consultancy',
    tagline: 'Expert guidance from concept to approval',
    color: '#2563eb',
    items: [
      { icon: '📊', text: 'Feasibility Studies & DPR Preparation' },
      { icon: '⚗️', text: 'Technology Selection (SBR, MBBR, ASP, etc.)' },
      { icon: '📐', text: 'Hydraulic & Process Design' },
      { icon: '🏛️', text: 'Government Approvals & Compliance Support' },
      { icon: '📄', text: 'Tender Documentation & BOQ Preparation' },
    ],
  },
  {
    id: 'turnkey',
    icon: '🏗️',
    title: 'Turnkey Execution',
    tagline: 'Complete project delivery under one roof',
    color: '#0891b2',
    items: [
      { icon: '🧱', text: 'Civil + Mechanical + Electrical + Instrumentation Works' },
      { icon: '📋', text: 'End-to-End Project Management' },
      { icon: '⚙️', text: 'Installation & Commissioning' },
      { icon: '🧪', text: 'Trial Runs & Performance Testing' },
      { icon: '👷', text: 'Operator Training & Handover' },
    ],
  },
]

const process = [
  { step: '01', title: 'Initial Consultation', desc: 'We understand your site, capacity needs, and regulatory requirements.' },
  { step: '02', title: 'Feasibility & Design', desc: 'Detailed DPR, technology selection, and hydraulic process design.' },
  { step: '03', title: 'Approvals & Tendering', desc: 'Government approvals, BOQ preparation, and contractor coordination.' },
  { step: '04', title: 'Construction & Commissioning', desc: 'Full civil, mechanical, and electrical execution with quality checks.' },
  { step: '05', title: 'Handover & Support', desc: 'Trial runs, operator training, and post-commissioning support.' },
]

const sectors = [
  { icon: '🏙️', name: 'Municipal STPs', desc: 'Urban sewage treatment for towns and cities' },
  { icon: '🏭', name: 'Industrial Effluent', desc: 'Effluent treatment for manufacturing units' },
  { icon: '🏘️', name: 'Panchayat / Rural', desc: 'Decentralized solutions for rural areas' },
  { icon: '🏗️', name: 'Infrastructure Projects', desc: 'Water tanks, sewage networks & more' },
]

function Services() {
  const [active, setActive] = useState('consultancy')
  const current = services.find(s => s.id === active)

  return (
    <div className="page">
      <div className="page-hero">
        <div className="container">
          <span className="section-label">What We Do</span>
          <h1>Our Services</h1>
          <p>Comprehensive STP solutions from consultancy to complete turnkey execution</p>
        </div>
      </div>

      {/* Service Tabs */}
      <section className="services-tabs-section">
        <div className="container">
          <div className="service-tabs">
            {services.map(s => (
              <button
                key={s.id}
                className={`service-tab ${active === s.id ? 'active' : ''}`}
                onClick={() => setActive(s.id)}
                style={{ '--tab-color': s.color }}
              >
                <span className="tab-icon">{s.icon}</span>
                <span>{s.title}</span>
              </button>
            ))}
          </div>

          <div className="service-panel">
            <div className="service-panel-header" style={{ '--panel-color': current.color }}>
              <div className="panel-icon">{current.icon}</div>
              <div>
                <h2 style={{ textAlign: 'left', marginBottom: '0.3rem', color: '#fff' }}>{current.title}</h2>
                <p>{current.tagline}</p>
              </div>
            </div>
            <div className="service-panel-items">
              {current.items.map(({ icon, text }, i) => (
                <div className="service-item" key={i}>
                  <div className="service-item-icon">{icon}</div>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Capacity Banner */}
      <section className="capacity-section">
        <div className="container">
          <div className="capacity-banner">
            <div className="capacity-left">
              <span className="section-label" style={{ background: 'rgba(255,255,255,0.1)', color: '#93c5fd' }}>Capacity Range</span>
              <div className="capacity-range">0.5 MLD – 10 MLD</div>
              <p>Serving both municipal and industrial sectors across India</p>
            </div>
            <div className="capacity-right">
              <div className="capacity-stat"><strong>6+</strong><span>Active Projects</span></div>
              <div className="capacity-stat"><strong>MP</strong><span>Primary Region</span></div>
              <div className="capacity-stat"><strong>4</strong><span>Technologies</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="process-section">
        <div className="container">
          <div className="section-center">
            <span className="section-label">How It Works</span>
            <h2>Our <span>Process</span></h2>
            <p className="section-subtitle">From first call to final handover — a structured, transparent workflow.</p>
          </div>
          <div className="process-steps">
            {process.map(({ step, title, desc }, i) => (
              <div className="process-step" key={step}>
                <div className="process-step-num">{step}</div>
                {i < process.length - 1 && <div className="process-connector" />}
                <div className="process-step-body">
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="sectors-section">
        <div className="container">
          <div className="section-center">
            <span className="section-label">Who We Serve</span>
            <h2>Sectors We <span>Cover</span></h2>
          </div>
          <div className="sectors-grid">
            {sectors.map(({ icon, name, desc }) => (
              <div className="sector-card" key={name}>
                <div className="sector-icon">{icon}</div>
                <h3>{name}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="services-cta-section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ color: '#fff' }}>Need a Custom STP Solution?</h2>
          <p>Tell us about your project and we'll design the right approach for you.</p>
          <div className="services-cta">
            <Link to="/contact" className="btn btn-white">Request a Quote →</Link>
            <Link to="/technologies" className="btn btn-secondary-light">View Technologies</Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services
