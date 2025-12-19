import React from 'react'
import './About.css'
import about_img from '../../assets/About.png'



function About() {
  return (
    <div className='about container'>
        <div className="about-left">
            <img src={about_img} alt="" className='about-img' />
            
        </div>
        <div className="about-right">
            <h3>ABOUT US</h3>
            <h2>Building Careers for the Future of Technology</h2>

    <p>
      Step into the world of innovation with our industry-driven IT programs.
      We focus on delivering practical skills, hands-on training, and 
      real-world experience to prepare students for high-demand tech careers.
    </p>

    <p>
      Whether you aim to become a software developer, UI/UX designer,
      data analyst, or IT specialist, our expert-led courses and
      modern curriculum provide the perfect pathway to achieve your goals
      and thrive in the fast-evolving tech industry.
    </p>
           
        </div>

    </div>
  )
}

export default About