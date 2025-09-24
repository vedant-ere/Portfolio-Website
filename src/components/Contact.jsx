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
      <div className="max-w-2xl space-y-6">
        <p className="text-clrgray leading-relaxed text-lg">
          I'm open to freelance opportunities and would love to collaborate! 
          If you have any requests or questions, feel free to reach out—I'm here to help!
        </p>
        
        {/* Optional: Direct contact info */}
        <div className="mt-6 flex space-x-6">
  <a href="mailto:erevedant@gmail.com" className="text-primary hover:underline">
    Drop me an email
  </a>
  <a href="https://www.linkedin.com/in/vedant-ere-1717b5251/" className="text-primary hover:underline">
    Connect on LinkedIn
  </a>
</div>
      </div>
    </div>
  );
};

export default Contact