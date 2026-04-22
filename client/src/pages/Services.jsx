import { Link } from 'react-router-dom'
import './page.css'
import './Services.css'

const services = {
  consultancy: [
    'Feasibility Studies & DPR Preparation',
    'Technology Selection (SBR, MBBR, ASP, etc.)',
    'Hydraulic & Process Design',
    'Government Approvals & Compliance Support',
    'Tender Documentation & BOQ Preparation',
  ],
  turnkey: [
    'Civil + Mechanical + Electrical + Instrumentation Works',
    'End-to-End Project Management',
    'Installation & Commissioning',
    'Trial Runs & Performance Testing',
    'Operator Training & Handover',
  ],
}

function Services() {
  return (
    <div className="page">
      <div className="page-hero">
        <div className="container">
          <h1>Our Services</h1>
          <p>Comprehensive STP solutions from consultancy to complete turnkey execution</p>
        </div>
      </div>

      <div className="page-content">
        <div className="container">
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">📋</div>
              <h3>STP Consultancy</h3>
              <ul>
                {services.consultancy.map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>
            <div className="service-card">
              <div className="service-icon">🏗️</div>
              <h3>Turnkey STP Execution</h3>
              <ul>
                {services.turnkey.map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>
          </div>

          <div className="capacity-banner">
            <h2>Capacity Range</h2>
            <p>We specialize in STPs ranging from</p>
            <div className="capacity-range">0.5 MLD to 10 MLD</div>
            <p>Serving both municipal and industrial sectors across India</p>
          </div>

          <div className="services-cta">
            <Link to="/contact" className="btn btn-primary">Request a Quote</Link>
            <Link to="/technologies" className="btn btn-secondary">View Technologies</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Services
