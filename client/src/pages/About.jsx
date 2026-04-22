import { Link } from 'react-router-dom'
import './page.css'
import './About.css'

function About() {
  return (
    <div className="page">
      <div className="page-hero">
        <div className="container">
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
              we deliver solutions that are not just compliant—but optimized for operational efficiency
              and lifecycle cost.
            </p>
          </div>

          <div className="approach-section">
            <h2>Our Approach</h2>
            <div className="approach-grid">
              <div className="approach-item">
                <span className="approach-icon">💡</span>
                <h3>Design Smart</h3>
                <p>Practical, ground-tested designs that balance performance with cost-efficiency.</p>
              </div>
              <div className="approach-item">
                <span className="approach-icon">🔧</span>
                <h3>Execute Precisely</h3>
                <p>Strict adherence to timelines, quality standards, and government norms.</p>
              </div>
              <div className="approach-item">
                <span className="approach-icon">✅</span>
                <h3>Deliver Reliably</h3>
                <p>End-to-end accountability from concept through commissioning and handover.</p>
              </div>
            </div>
          </div>

          <div className="leadership-section">
            <h2>Leadership</h2>
            <div className="leaders-grid">
              <div className="leader-card">
                <div className="leader-avatar">AW</div>
                <h3>Amit Wagh</h3>
                <p>Director / Partner</p>
              </div>
              <div className="leader-card">
                <div className="leader-avatar">BN</div>
                <h3>Bhupendra Nimare</h3>
                <p>Director / Partner</p>
              </div>
            </div>
            <p className="leadership-note">
              Driven by technical expertise and execution-focused leadership, the firm is committed
              to delivering reliable and scalable wastewater solutions.
            </p>
          </div>

          <div className="about-cta">
            <Link to="/contact" className="btn btn-primary">Get in Touch</Link>
            <Link to="/services" className="btn btn-secondary">Our Services</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
