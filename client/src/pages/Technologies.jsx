import { Link } from 'react-router-dom'
import './page.css'
import './Technologies.css'

const technologies = [
  {
    name: 'SBR (Sequential Batch Reactor)',
    icon: '🔄',
    description: 'A fill-and-draw activated sludge system where all treatment steps occur in a single tank in timed sequences. Ideal for variable flow conditions.',
    advantages: ['Flexible operation', 'Compact footprint', 'Excellent nutrient removal', 'Low sludge production'],
  },
  {
    name: 'MBBR (Moving Bed Biofilm Reactor)',
    icon: '🌊',
    description: 'Uses plastic carrier media to support biofilm growth, combining the best of activated sludge and biofilm processes for high-efficiency treatment.',
    advantages: ['High treatment efficiency', 'Easy to upgrade', 'Robust to load variations', 'Low maintenance'],
  },
  {
    name: 'ASP (Activated Sludge Process)',
    icon: '⚗️',
    description: 'A conventional biological treatment process using aeration and microbial activity to break down organic matter in wastewater.',
    advantages: ['Well-established', 'Cost-effective', 'Large capacities', 'Reliable performance'],
  },
  {
    name: 'Hybrid Systems',
    icon: '🔗',
    description: 'Combines multiple treatment technologies to achieve superior performance, tailored to specific site conditions and effluent requirements.',
    advantages: ['Customized solutions', 'Multi-tech benefits', 'Site-optimized', 'Future-proof design'],
  },
]

function Technologies() {
  return (
    <div className="page">
      <div className="page-hero">
        <div className="container">
          <span className="section-label">Our Expertise</span>
          <h1>Technologies We Work With</h1>
          <p>Modern, proven treatment technologies for optimal STP performance</p>
        </div>
      </div>

      <div className="page-content bg-light">
        <div className="container">
          <div className="tech-cards">
            {technologies.map((tech, i) => (
              <div key={i} className="tech-card">
                <div className="tech-header">
                  <div className="tech-icon">{tech.icon}</div>
                  <h3>{tech.name}</h3>
                </div>
                <p className="tech-description">{tech.description}</p>
                <ul className="tech-advantages">
                  {tech.advantages.map((adv, j) => <li key={j}>{adv}</li>)}
                </ul>
              </div>
            ))}
          </div>

          <div className="tech-cta">
            <Link to="/contact" className="btn btn-primary">Discuss Technology Options →</Link>
            <Link to="/services" className="btn btn-secondary">View Services</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Technologies
