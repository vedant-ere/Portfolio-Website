import React from "react";
import { CgArrowsScrollH } from "react-icons/cg";

const ProjectsDisplay = ({ image, techStack, name, description, projectLink, githubLink }) => {
  return (
    <div className="mt-8 border border-clrgray" style={{ width: 331 }}>
      <div className="">
        <img src={image} width="331" height="202" alt="" />
      </div>
      
      <div className="border p-4 border-clrgray py-2">{techStack}</div>
      
      <div className="p-4">
        <h1 className="text-3xl mb-2">{name}</h1>
        <p className="text-clrgray">{description}</p>
      </div>

      {/* Updated button section with proper external links */}
      <div className="flex gap-2 m-4">
        {/* Live Demo Button */}
        {projectLink && projectLink !== "#" ? (
          <a 
            href={projectLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 border border-primary flex items-center justify-center space-x-2 hover:bg-primary hover:text-white transition-colors"
          >
            <span>Live</span>
            <CgArrowsScrollH className="text-2xl" />
          </a>
        ) : (
          <span className="px-5 py-2 border border-gray-500 text-gray-500 flex items-center justify-center space-x-2 cursor-not-allowed">
            <span>Live</span>
            <CgArrowsScrollH className="text-2xl" />
          </span>
        )}

        {/* GitHub Button (optional) */}
        {githubLink && githubLink !== "#" && (
          <a 
            href={githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 border border-gray-400 text-gray-400 hover:border-white hover:text-white transition-colors"
          >
            GitHub
          </a>
        )}
      </div>
    </div>
  );
};

export default ProjectsDisplay;