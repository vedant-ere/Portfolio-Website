import React, { useState } from "react";
import ProjectsDisplay from "../components/ProjectsDisplay";
import impromptuImg from "../assets/impromptu.png";
import { Link } from "react-router-dom";


const Projects = () => {
  const [showAll, setShowAll] = useState(false);

  // Example projects array
  const projects = [
    {
      image: impromptuImg,
      techStack: "Machine Learning",
      name: "Impromptu",
      description: "AI Based Facial Recognition Social Media Gallery",
    },
    {
      image: impromptuImg ,
      techStack: "React",
      name: "Project Two",
      description: "Real-Time Chat Application",
    },
    {
      image: impromptuImg,
      techStack: "Node.js",
      name: "Project Three",
      description: "API Service for E-Commerce",
    },
    {
      image: impromptuImg,
      techStack: "Python",
      name: "Project Four",
      description: "Data Analysis Platform",
    },
    {
      image: impromptuImg,
      techStack: "Flutter",
      name: "Project Five",
      description: "Mobile App for Finance Tracking",
    },
  ];

  // Show only the first three projects unless `showAll` is true
  const visibleProjects = showAll ? projects : projects.slice(0, 3);

  return (
    <div>
      {/* Header */}
      <div className="w-full flex items-center space-x-4 mb-8">
        <span className="text-primary text-4xl">#</span>
        <span className="text-3xl">projects</span>
        <div className="flex-1 border-t border-primary"></div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {visibleProjects.map((project, index) => (
          <ProjectsDisplay
            key={index}
            image={project.image}
            techStack={project.techStack}
            name={project.name}
            description={project.description}
          />
        ))}
      </div>

      {/* View All Button */}
      {!showAll && (
        <div className="flex justify-center mt-6">
            <Link to="/projects">
          <button
            className="px-6 py-2 border border-primary text-primary hover:bg-primary hover:text-white transition"
            // onClick={() => setShowAll(true)}
          >
            View All
          </button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default Projects;
