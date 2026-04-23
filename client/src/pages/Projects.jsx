import { Link } from 'react-router-dom'
import './page.css'
import './Projects.css'

const projects = [
  { id: 1, name: 'Dhamnod', technology: 'MBBR Technology', location: 'Madhya Pradesh', image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&q=80' },
  { id: 2, name: 'Thandla', technology: 'MBBR Technology', location: 'Madhya Pradesh', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80' },
  { id: 3, name: 'Shamgarh', technology: 'SBR Technology', location: 'Madhya Pradesh', image: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=600&q=80' },
  { id: 4, name: 'Kukdeshwar', technology: 'Execution Phase', location: 'Madhya Pradesh', image: 'https://images.unsplash.com/photo-1590496793929-36417d3117de?w=600&q=80' },
  { id: 5, name: 'Water Tank Construction', technology: 'Demo Project', location: 'Rewa, Madhya Pradesh', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80' },
  { id: 6, name: 'Sewage Construction', technology: 'Demo Project', location: 'Indore, Madhya Pradesh', image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&q=80' },
]

const techColors = {
  'MBBR Technology': '#059669',
  'SBR Technology': '#2563eb',
  'Execution Phase': '#d97706',
  'Demo Project': '#7c3aed',
}

function Projects() {
  return (
    <div className="page">
      <div className="page-hero">
        <div className="container">
          <span className="section-label">Portfolio</span>
          <h1>Ongoing Projects</h1>
          <p>Currently executing multiple STP projects across Madhya Pradesh</p>
        </div>
      </div>

      <div className="page-content bg-light">
        <div className="container">
          <div className="projects-grid">
            {projects.map((project) => (
              <div
                key={project.id}
                className="project-card"
                style={{ backgroundImage: `url(${project.image})` }}
              >
                <div className="project-card-overlay" />
                <div className="project-card-content">
                  <div className="project-number">{String(project.id).padStart(2, '0')}</div>
                  <h3>{project.name}</h3>
                  <span className="tech-badge" style={{ background: techColors[project.technology] || '#2563eb' }}>
                    {project.technology}
                  </span>
                  <p className="project-location">📍 {project.location}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="compliance-note">
            ✅ Each project is handled with strict adherence to government norms and environmental standards.
          </div>

          <div className="projects-cta">
            <Link to="/contact" className="btn btn-primary">Discuss Your Project →</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Projects
