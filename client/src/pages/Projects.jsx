import { Link } from 'react-router-dom'
import './page.css'
import './Projects.css'

const projects = [
  { id: 1, name: 'Dhamnod', technology: 'MBBR Technology', location: 'Madhya Pradesh' },
  { id: 2, name: 'Thandla', technology: 'MBBR Technology', location: 'Madhya Pradesh' },
  { id: 3, name: 'Shamgarh', technology: 'SBR Technology', location: 'Madhya Pradesh' },
  { id: 4, name: 'Kukdeshwar', technology: 'Execution Phase', location: 'Madhya Pradesh' },
  { id: 5, name: 'Water Tank Construction', technology: 'Demo Project', location: 'Rewa, Madhya Pradesh' },
  { id: 6, name: 'Sewage Construction', technology: 'Demo Project', location: 'Indore, Madhya Pradesh' },
]

const techColors = {
  'MBBR Technology': '#27ae60',
  'SBR Technology': '#2980b9',
  'Execution Phase': '#e67e22',
  'Demo Project': '#8e44ad',
}

function Projects() {
  return (
    <div className="page">
      <div className="page-hero">
        <div className="container">
          <h1>Ongoing Projects</h1>
          <p>Currently executing multiple STP projects across Madhya Pradesh</p>
        </div>
      </div>

      <div className="page-content bg-light">
        <div className="container">
          <div className="projects-grid">
            {projects.map((project) => (
              <div key={project.id} className="project-card">
                <div className="project-number">{String(project.id).padStart(2, '0')}</div>
                <h3>{project.name}</h3>
                <span className="tech-badge" style={{ background: techColors[project.technology] || '#4a90e2' }}>
                  {project.technology}
                </span>
                <p>📍 {project.location}</p>
              </div>
            ))}
          </div>

          <div className="compliance-note">
            <p>✅ Each project is being handled with strict adherence to government norms and environmental standards.</p>
          </div>

          <div className="projects-cta">
            <Link to="/contact" className="btn btn-primary">Discuss Your Project</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Projects
