import React from 'react'
import { animateScroll as scroll } from 'react-scroll'
import About from './About'
import Projects from './Projects'
import '../../../public/StylesMain'
import Contact from './Contact'

export default function Home(){

  const scrollToTop = () => {
    scroll.scrollToTop();
  };
  return(
    <box-l borderWidth="0">
      <stack-l space="var(--s5)">
      <center-l andText="true">
        <box-l id="landing-page" borderWidth="0">
        <h1>My name is Bobby, I am a <span>Brand and Compliance Specialist</span></h1>
        <p className="home-paragraph">Safeguarding Your Brand at Every Step
Brand compliance isn’t just about checking boxes—it’s about protecting the trust that makes your business thrive. I bring years of experience in intellectual property enforcement, risk management, and compliance operations to help brands navigate today’s complex marketplace.
I’ve worked on everything from building dashboards that track thousands of sellers across global platforms to designing rules and frameworks that prevent counterfeit listings before they reach customers. My approach combines data-driven insights with practical compliance strategies, ensuring businesses stay protected while keeping operations smooth.
Whether it’s reducing risk, streamlining compliance workflows, or strengthening brand integrity, I focus on solutions that give teams the confidence to grow without hesitation. With the right guardrails in place, brands can move faster, smarter, and safer.</p>
        </box-l>
          </center-l> 
        <box-l borderWidth="0" className="home-container">
        <cluster-l justify="flex-end">
          <box-l className="border" borderWidth="var(--border-thick)">
            <p>Currently available for hire</p>
            </box-l>
          </cluster-l>
          </box-l>
        <div className="pattern-diagonal-stripes-lg separator"></div>
          <About/>
          <div className="pattern-diagonal-stripes-lg separator"><box-l borderWidth="0"><a onClick={scrollToTop}>Scroll to top</a></box-l></div>
          <Projects/>
          <div className="pattern-diagonal-stripes-lg separator"><box-l borderWidth="0"><a onClick={scrollToTop}>Scroll to top</a></box-l></div>
          <Contact/>
          <div className="pattern-diagonal-stripes-lg separator"><box-l borderWidth="0"><a onClick={scrollToTop}>Scroll to top</a></box-l></div>
      </stack-l>
      
      </box-l>
      
  )
}