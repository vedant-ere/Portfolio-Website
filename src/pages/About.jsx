import React, { useState } from "react";

const About = () => {
  const [readMore, setReadMore] = useState(false);
  return (
    <div>
      {/* Header */}
      <div className="w-full flex items-center space-x-4 mb-8">
        <span className="text-primary text-4xl">#</span>
        <span className="text-3xl">about</span>
        <div className="flex-1 border-t border-primary"></div>
      </div>

      <div className="w-3/4 text-clrgray tracking-wide leading-loose break-normal">
        Hi, I’m Vedant Ere, A passionate full-stack web developer from India
        with expertise in building modern, scalable, and efficient web
        applications.
        

         My skill set spans both front-end and back-end
        development, enabling me to deliver complete solutions that align with
        user needs and business goals. 
        
        
        What I Do: On the front end, I create
        sleek and intuitive user interfaces using React.js, ensuring responsive
        and engaging designs that captivate users. On the back end, I leverage
        Node.js to build robust server-side architectures that are efficient and
        maintainable. For databases, I utilize MongoDB, designing scalable and
        secure data solutions that handle everything from small applications to
        large-scale projects.
      </div>
    </div>
  );
};

export default About;
