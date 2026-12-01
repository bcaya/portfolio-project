import React from 'react'
import { Link } from 'react-router-dom'

export default function ProjectCard({ project }) {
  const { title, href, external, image, tags, description } = project
  const preview = (
    <>
      <img className="project-image" src={image} alt="" loading="lazy" decoding="async" />
      <h3>{title}</h3>
    </>
  )

  return (
    <article className="project-card">
      {external ? (
        <a className="project-link" href={href} target="_blank" rel="noreferrer">{preview}</a>
      ) : (
        <Link className="project-link" to={href}>{preview}</Link>
      )}
      <div className="project-copy">
        <p>{description}</p>
        <ul className="project-tags" aria-label="Technologies">
          {tags.map(tag => <li key={tag}>{tag}</li>)}
        </ul>
      </div>
    </article>
  )
}
