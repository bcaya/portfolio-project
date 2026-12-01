import React from 'react'
import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="site-header">
      <nav className="portfolio-shell portfolio-nav" aria-label="Main navigation">
        <Link className="site-logo" to="/">bobby.caya<span aria-hidden="true">_</span></Link>
        <div className="site-nav-links">
          <Link to="/#about">About</Link>
          <Link to="/#projects">Projects</Link>
          <Link to="/#contact">Contact</Link>
        </div>
      </nav>
    </header>
  )
}
