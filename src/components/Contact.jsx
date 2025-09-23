import React from 'react';

const Contact = () => {
  return (
    <div>
      {/* Header */}
      <div className="w-full flex items-center space-x-4 mb-8">
        <span className="text-primary text-4xl">#</span>
        <span className="text-3xl">contacts</span>
        <div className="flex-1 border-t border-primary"></div>
      </div>

      {/* Contact Text */}
      <div className="max-w-2xl">
        <p className="text-clrgray leading-relaxed text-lg">
          I'm open to freelance opportunities and would love to collaborate! 
          If you have any requests or questions, feel free to reach out
        </p>
      </div>
    </div>
  );
};

export default Contact;