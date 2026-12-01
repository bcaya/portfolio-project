import React from 'react'
import { photos, profile } from './portfolioContent'

export default function About() {
  return (
    <section id="about" className="portfolio-section" aria-labelledby="about-title">
      <div className="about-layout">
        <div className="about-copy">
          <h2 id="about-title"><span aria-hidden="true">#</span>about</h2>
          <p>I’m Bobby Caya, a {profile.role} with a background in web development and data analysis.</p>
          <p>I’ve built front-end and back-end applications, worked with APIs, and turned datasets into visualizations and dashboards.</p>
          <p>Outside of work, I enjoy camping, photography, and collecting vinyl records.</p>
        </div>
        <img className="about-portrait" {...profile.portrait} loading="lazy" decoding="async" />
      </div>
      <ul className="photo-gallery" aria-label="Personal photos">
        {photos.map(photo => (
          <li key={photo.src}><img {...photo} loading="lazy" decoding="async" /></li>
        ))}
      </ul>
    </section>
  )
}
