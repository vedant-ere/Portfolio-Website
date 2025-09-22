import React from 'react'
import { Link } from 'react-router-dom'
import QuoteBlock from './QuoteBlock'
import Projects from '../pages/Projects'
import Skills from '../pages/Skills'
import About from '../pages/About'

const Banner = () => {
  return (
    <div className=''>
    <div className='flex mt-12'>
      <div className='w-1/2 '>
        <h1 className='md:text-5xl text-2xl font-medium mb-7 text-primary '>I'm Vedant Ere <span className='text-white'>Web Developer</span>  </h1>
        <p className='mb-10'>I'm passionate about turning designs into reality, focusing on writing clean code Let's team up and elevate the web together! ✨💻 #WebDev #CodeCrafting</p>
        <Link to="/contacts">
        <button className='px-5 py-2 border mt-14 border-primary hover:bg-primary hover:bg-opacity-10'>
            Contact Me!
        </button>
        </Link>
      </div>

      <div>
        <img src="/hacker.png" className='' alt="" />
        <p className=' w-fit px-6 py-4 border'>Currently learning MERN stack</p>
      </div>
    </div>
    <Projects />
    <Skills></Skills>
    <About></About>
    </div>
  )
}

export default Banner
