import React from 'react'
import { Link } from 'react-router-dom'
import '../../../public/StylesMain'

export default function Projects(){
  return(
    <box-l borderWidth="0" padding="var(--s2)" id="projects">
      <h2>#projects</h2>
      <grid-l  min="calc(var(--measure) / 2)">
        <box-l>
          <stack-l>
          <Link to="/records" className="projects">
            <frame-l ratio="1:1">
            <img src="/project_1.png" />
            </frame-l>
            </Link>
            <cluster-l>
            <p>HTML</p>
            <p>responsive CSS</p>
            <p>React</p>
            <p>Javascript</p>
            <p>Express</p>
            <p>Axios</p>
          </cluster-l>
          <Link to="/records" className="projects"> <h3>My Discogs Collection</h3></Link>
          <p>Using the React, Vite, React-Router-Dom and the Discogs API to display my vinyl collection. I utilized routes, added search functionality and set up a backend Express server for making API calls. This was a super fun project! Guide on how I made this coming soon.</p>
          </stack-l>
        </box-l>
          <box-l>
            <stack-l>
            <Link to="https://observablehq.com/@bobby-works/national-park-visit-tracker-in-watercolor" target="_blank">
            <frame-l ratio="1:1">
              <img src="/map-project.png" alt="image of US Map project "/>
            </frame-l>
            </Link>
            <cluster-l>
              <p>Javascript</p>
              <p>JSON</p>
              <p>Data Visualization</p>
              <p>External Data Source</p>
            </cluster-l>
            <Link to="https://observablehq.com/@bobby-works/national-park-visit-tracker-in-watercolor" target="_blank">
            <h3>National Parks Map Tracker</h3>
            </Link>
            <p>I encountered a really cool watercolor map project and I expaned on it by making it a national parks visit tracker to visualize the data in a new way</p>
            </stack-l>
          </box-l>
          <box-l>
            <stack-l>
            <Link to="https://www.kaggle.com/code/bobbycaya/case-study-cyclistic-bike-share" target="_blank">
            <frame-l ratio="1:1">
              <img src="/cyclistic-cover.png" alt="Cover of Case Study"/>
            </frame-l>
            </Link>
            <cluster-l>
              <box-l>Data Analysis</box-l>
              <box-l>R Programming Language</box-l>
              <box-l>Data Visualization</box-l>
              <box-l>Data Cleaning</box-l>
            </cluster-l>
            <Link to="https://www.kaggle.com/code/bobbycaya/case-study-cyclistic-bike-share" target="_blank">
            <h3>Cyclistic Case Study</h3>
            </Link>
            <p>In this project, I analyzed large-scale bike share data to uncover usage trends and rider behaviors. Using R, I cleaned and transformed multiple CSV datasets, ensuring data integrity before conducting exploratory analysis. I created data visualizations to illustrate key insights, including peak usage times, member vs. casual rider patterns, and trip duration trends. The findings were compiled into a presentation and shared on Kaggle for further exploration.</p>
            </stack-l>
          </box-l>
        </grid-l> 
    </box-l>
 
      
  )
}