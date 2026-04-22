import { Link } from 'react-router-dom'
import './page.css'
import './Home.css'

function Home() {
  return (
    <div className="page">
      <section className="hero">
        <div className="container">
          <h1>End-to-End Sewage Treatment Plant Solutions</h1>
          <p className="subtitle">From Concept to Commissioning | 0.5 MLD to 10 MLD</p>
          <p className="description">
            We design, engineer, and execute high-performance STPs with a focus on compliance,
            efficiency, and long-term reliability.
          </p>
          <div className="cta-buttons">
            <Link to="/contact" className="btn btn-primary">Get a Consultation</Link>
            <Link to="/projects" className="btn btn-secondary">View Our Projects</Link>
          </div>
        </div>
      </section>

      <section className="home-summary">
        <div className="container">
          <h2>What We Offer</h2>
          <div className="summary-grid">
            <div className="summary-card">
              <div className="summary-icon">🏗️</div>
              <h3>STP Consultancy</h3>
              <p>Feasibility studies, DPR preparation, technology selection, and government approvals.</p>
              <Link to="/services" className="btn btn-secondary">Learn More</Link>
            </div>
            <div className="summary-card">
              <div className="summary-icon">⚙️</div>
              <h3>Turnkey Execution</h3>
              <p>End-to-end project management from civil works to commissioning and handover.</p>
              <Link to="/services" className="btn btn-secondary">Learn More</Link>
            </div>
            <div className="summary-card">
              <div className="summary-icon">🔬</div>
              <h3>Modern Technologies</h3>
              <p>SBR, MBBR, ASP and hybrid systems for optimal treatment performance.</p>
              <Link to="/technologies" className="btn btn-secondary">Learn More</Link>
            </div>
            <div className="summary-card">
              <div className="summary-icon">📍</div>
              <h3>Ongoing Projects</h3>
              <p>Active STP projects across Madhya Pradesh — Dhamnod, Thandla, Shamgarh & more.</p>
              <Link to="/projects" className="btn btn-secondary">View Projects</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="why-us-home">
        <div className="container">
          <h2>Why Choose Us</h2>
          <div className="benefits-grid">
            <div className="benefit">✔ Strong execution capability (not just consultants)</div>
            <div className="benefit">✔ Hands-on experience in government STP projects</div>
            <div className="benefit">✔ Focus on timely delivery and cost control</div>
            <div className="benefit">✔ Practical designs that work on ground (not just paper)</div>
            <div className="benefit">✔ End-to-end responsibility from design to commissioning</div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
