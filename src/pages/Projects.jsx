import React, { useState } from "react";
import ProjectsDisplay from "../components/ProjectsDisplay";
import useProjects from '../hooks/userProject.js';
import { Link } from "react-router-dom";

const Projects = () => {
  const [showAll, setShowAll] = useState(false);
  const { projects, loading, error } = useProjects();

  if (loading) {
    return (
      <div>
        <div className="w-full flex items-center space-x-4 mb-8">
          <span className="text-primary text-4xl">#</span>
          <span className="text-3xl">projects</span>
          <div className="flex-1 border-t border-primary"></div>
        </div>
        <div className="flex justify-center items-center h-64">
          <p className="text-clrgray">Loading projects...</p>
        </div>
      </div>
    );
  }

  // Handle error state
  if (error) {
    return (
      <div>
        <div className="w-full flex items-center space-x-4 mb-8">
          <span className="text-primary text-4xl">#</span>
          <span className="text-3xl">projects</span>
          <div className="flex-1 border-t border-primary"></div>
        </div>
        <div className="flex justify-center items-center h-64">
          <p className="text-red-400">Error: {error}</p>
        </div>
      </div>
    );
  }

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
            key={project.id || index}
            image={project.image}
            techStack={project.techStack}
            name={project.name}
            description={project.description}
            projectLink={project.projectLink}  // Added this
            githubLink={project.githubLink}    // Added this
          />
        ))}
      </div>

      {/* View All Button */}
      {!showAll && projects.length > 3 && (
        <div className="flex justify-center mt-6">
          <Link to="/projects">
            <button className="px-6 py-2 border border-primary text-primary hover:bg-primary hover:text-white transition">
              View All
            </button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default Projects;