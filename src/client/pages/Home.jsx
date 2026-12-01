import React from 'react'
import About from './About'
import Projects from './Projects'
import Contact from './Contact'
import { profile } from './portfolioContent'
import './portfolio.css'

export default function Home() {
  return (
    <div className="portfolio">
      <section className="portfolio-hero" aria-labelledby="home-title">
        <div className="portfolio-shell">
          <p className="hero-name">{profile.name}</p>
          <h1 id="home-title">{profile.role}</h1>
          <p className="hero-intro">
            My background spans web development and data analysis. Here’s a selection of what I’ve built and explored.
          </p>
          <div className="hero-actions">
            <a className="portfolio-button" href="#projects">View projects</a>
            <a className="portfolio-button portfolio-button-secondary" href="#contact">Get in touch</a>
          </div>
        </div>
      </section>
      <div className="portfolio-shell">
        <About />
        <Projects />
        <Contact />
      </div>
    </div>
  )
}
