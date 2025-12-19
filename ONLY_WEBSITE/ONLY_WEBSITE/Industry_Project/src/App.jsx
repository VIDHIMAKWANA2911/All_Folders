import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import Program from './Components/Programs/Program'
import Title from './Components/Title/Title'
import About from './Components/About/About'
import Campus from './Components/Campus/Campus'
import Testimonias from './Components/Testimonials/Testimonials'
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer'



function App() {
 

  return (
    <>
   <Navbar/>
   <Hero/>
     <Title subTitle="Our Courses" title="Explore What We Provide" />
<Program />
<About />

<Title subTitle="Photo Gallery" title="Beautiful Campus Moments" />
<Campus />

<Title subTitle="Student Feedback" title="Hear From Our Students" />
<Testimonias />

<Title subTitle="Reach Us" title="Connect With Our Team" />
  <Contact/>
  <Footer/>

    </>
  )
}

export default App
