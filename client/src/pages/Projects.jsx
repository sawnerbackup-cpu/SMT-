import { useState, useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import './page.css'
import './Projects.css'

function Projects() {
  const [projects, setProjects] = useState([])

  useEffect(() => {
    axios.get('http://localhost:5000/api/projects').then(res => setProjects(res.data)).catch(console.error)
  }, [])

  const techColors = {
    'MBBR Technology': '#27ae60',
    'SBR Technology': '#2980b9',
    'Execution Phase': '#e67e22',
    'Demo Project': '#8e44ad',
  }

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
                <span
                  className="tech-badge"
                  style={{ background: techColors[project.technology] || '#4a90e2' }}
                >
                  {project.technology}
                </span>
                <p>📍 {project.location}</p>
              </div>
            ))}
          </div>

          <div className="compliance-note">
            <p>
              ✅ Each project is being handled with strict adherence to government norms
              and environmental standards.
            </p>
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
