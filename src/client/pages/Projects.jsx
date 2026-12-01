import React from 'react'
import ProjectCard from '../components/ProjectCard'
import { projects } from './portfolioContent'

export default function Projects() {
  return (
    <section id="projects" className="portfolio-section" aria-labelledby="projects-title">
      <h2 id="projects-title"><span aria-hidden="true">#</span>projects</h2>
      <div className="project-grid">
        {projects.map(project => <ProjectCard key={project.href} project={project} />)}
      </div>
    </section>
  )
}
