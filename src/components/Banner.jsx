import React from "react";
import { Link } from "react-router-dom";
import QuoteBlock from "./QuoteBlock";
import Projects from "../pages/Projects";
import Skills from "../pages/Skills";
import About from "../pages/About";
import { scrollToSection } from "../utils/scrollUtils";
import Contact from "./Contact";


const Banner = () => {
  const handleNav = (sectionId) => {
    scrollToSection(sectionId)
  }
  return (
    <div className="">
      <section id="home" className="mb-20">
        <div className="flex mt-12">
          <div className="w-1/2 ">
            <h1 className="md:text-5xl text-2xl font-medium mb-7 text-primary ">
              I'm Vedant Ere <span className="text-white">Web Developer</span>{" "}
            </h1>
            <p className="mb-10">
              Hi, I’m a Software developer passionate about turning ideas into elegant, functional code. I love exploring new technologies, focusing on usability and performance, and building digital experiences that truly make an impact
            </p>
            
              <button onClick={() => handleNav('contact')} className="px-5 py-2 border mt-14 border-primary hover:bg-primary hover:bg-opacity-10">
                Contact Me!
              </button>
            
          </div>

          <div>
            <img src="/myImage.png" className="" alt="" />
            
            <a
              href="/resume.pdf"
              download="Vedant_Ere_Resume.pdf"
              className="inline-block mt-4 px-6 py-2 border border-primary text-primary hover:bg-primary hover:text-white transition-colors"
            >
              Download Resume
            </a>
          </div>
        </div>
      </section>

      <section id="projects" className="py-2">
        <Projects />
      </section>

      <section id="skills" className=" py-2">
        <Skills></Skills>
      </section>

      <section id="about" className=" py-2">
        <About></About>
      </section>

      <section id="contact" className=" py-2">
        <Contact></Contact>
      </section>
    </div>
  );
};

export default Banner;
