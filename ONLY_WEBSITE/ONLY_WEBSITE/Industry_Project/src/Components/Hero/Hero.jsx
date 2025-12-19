import React from 'react'
import { FaArrowRight } from "react-icons/fa";

import './Hero.css'

function Hero() {
  return (
    <div className='hero container'>
      <div className="hero-text">
        <h1>Empowering Students for the Future of Technology</h1>
        <p>Our modern, industry-aligned curriculum helps learners develop the skills and confidence needed to succeed in today’s fast-growing IT landscape.</p>

        <button className='btn'>Explore more <FaArrowRight className='icon' />
        </button>
      </div>
    </div>
  )
}

export default Hero;