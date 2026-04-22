import { useState, useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import './page.css'
import './Technologies.css'

const techDetails = {
  'SBR (Sequential Batch Reactor)': {
    icon: '🔄',
    description: 'A fill-and-draw activated sludge system where all treatment steps occur in a single tank in timed sequences. Ideal for variable flow conditions.',
    advantages: ['Flexible operation', 'Compact footprint', 'Excellent nutrient removal', 'Low sludge production'],
  },
  'MBBR (Moving Bed Biofilm Reactor)': {
    icon: '🌊',
    description: 'Uses plastic carrier media to support biofilm growth, combining the best of activated sludge and biofilm processes for high-efficiency treatment.',
    advantages: ['High treatment efficiency', 'Easy to upgrade', 'Robust to load variations', 'Low maintenance'],
  },
  'ASP (Activated Sludge Process)': {
    icon: '⚗️',
    description: 'A conventional biological treatment process using aeration and microbial activity to break down organic matter in wastewater.',
    advantages: ['Well-established technology', 'Cost-effective', 'Suitable for large capacities', 'Reliable performance'],
  },
  'Hybrid Systems': {
    icon: '🔗',
    description: 'Combines multiple treatment technologies to achieve superior performance, tailored to specific site conditions and effluent requirements.',
    advantages: ['Customized solutions', 'Best of multiple technologies', 'Optimized for site conditions', 'Future-proof design'],
  },
}

function Technologies() {
  const [technologies, setTechnologies] = useState([])

  useEffect(() => {
    axios.get('/api/technologies').then(res => setTechnologies(res.data)).catch(console.error)
  }, [])

  return (
    <div className="page">
      <div className="page-hero">
        <div className="container">
          <h1>Technologies We Work With</h1>
          <p>Modern, proven treatment technologies for optimal STP performance</p>
        </div>
      </div>

      <div className="page-content bg-light">
        <div className="container">
          <div className="tech-cards">
            {technologies.map((tech, i) => {
              const detail = techDetails[tech] || {}
              return (
                <div key={i} className="tech-card">
                  <div className="tech-header">
                    <span className="tech-icon">{detail.icon}</span>
                    <h3>{tech}</h3>
                  </div>
                  <p className="tech-description">{detail.description}</p>
                  {detail.advantages && (
                    <ul className="tech-advantages">
                      {detail.advantages.map((adv, j) => <li key={j}>{adv}</li>)}
                    </ul>
                  )}
                </div>
              )
            })}
          </div>

          <div className="tech-cta">
            <Link to="/contact" className="btn btn-primary">Discuss Technology Options</Link>
            <Link to="/services" className="btn btn-secondary">View Services</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Technologies
