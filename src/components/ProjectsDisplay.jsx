import React from "react";

import { Link } from "react-router-dom";
import { CgArrowsScrollH } from "react-icons/cg";


const ProjectsDisplay = ({image, techStack, name, description, projectLink }) => {
  return (
    <div className="mt-8 border border-clrgray " style={{ width: 331 }}>
      <div className="">
        <img src={image} width="331" height="202" alt="" />
      </div>
      <div className="border p-4 border-clrgray py-2">{techStack}</div>
      <div className="p-4">
        <h1 className="text-3xl mb-2">{name} </h1>
        <p className="text-clrgray">{description}</p>
      </div>

      <Link to={projectLink}>
        <button className="px-5 py-2 m-4 border w-36 border-primary flex items-center justify-center space-x-2">
          <span>Live</span>
          <CgArrowsScrollH className="text-2xl " />
        </button>
      </Link>
    </div>
  );
};

export default ProjectsDisplay;
