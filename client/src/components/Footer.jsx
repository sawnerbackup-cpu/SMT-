import { Link } from 'react-router-dom'
import Logo from './Logo'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <Logo />
              <p>Specialized infrastructure firm delivering reliable, compliant, and efficient Sewage Treatment Plant solutions across India.</p>
            </div>
            <div className="footer-col">
              <h4>Quick Links</h4>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/services">Services</Link></li>
                <li><Link to="/projects">Projects</Link></li>
                <li><Link to="/technologies">Technologies</Link></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Services</h4>
              <ul>
                <li><Link to="/services">STP Consultancy</Link></li>
                <li><Link to="/services">Turnkey Execution</Link></li>
                <li><Link to="/technologies">SBR Technology</Link></li>
                <li><Link to="/technologies">MBBR Technology</Link></li>
                <li><Link to="/contact">Get a Quote</Link></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Contact</h4>
              <ul className="footer-contact">
                <li>📍 Madhya Pradesh, India</li>
                <li>📞 (Add number)</li>
                <li>📧 (Add email)</li>
              </ul>
              <div className="footer-badge">0.5 MLD – 10 MLD Capacity</div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>© 2024 STP Consultancy & Turnkey Solutions. All rights reserved.</p>
          <p>Designed for excellence in wastewater management.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
