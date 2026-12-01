import React from 'react'
import { Link } from 'react-router-dom'

export default function ProjectCard({ project }) {
  const { title, href, external, image, tags, description } = project

  return (
    <article className="project-card">
      <img className="project-image" src={image} alt="" loading="lazy" decoding="async" />
      <div className="project-copy">
        <h3>
          {external ? (
            <a href={href} target="_blank" rel="noreferrer">{title}</a>
          ) : (
            <Link to={href}>{title}</Link>
          )}
        </h3>
        <p>{description}</p>
        <ul className="project-tags" aria-label="Technologies">
          {tags.map(tag => <li key={tag}>{tag}</li>)}
        </ul>
      </div>
    </article>
  )
}
