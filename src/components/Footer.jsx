
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';

const Footer = () => {
  return (
    <footer className="py-8 border-t border-clrgray">
      <div className="max-w-screen-lg mx-auto px-4">
        <div className="flex justify-between items-center">
          
          {/* Left side - Copyright */}
          <div className="text-clrgray text-sm">
            © 2024 Vedant Ere. All rights reserved.
          </div>

          {/* Right side - Social Links */}
          <div className="flex space-x-4">
            <a 
              href="https://github.com/vedant-ere" 
              target="_blank"
              className="text-clrgray hover:text-primary transition-colors"
            >
              <FaGithub size={20} />
            </a>
            <a 
              href="https://www.linkedin.com/in/vedant-ere-1717b5251/" 
              target="_blank"
              className="text-clrgray hover:text-primary transition-colors"
            >
              <FaLinkedin size={20} />
            </a>
            <a 
              href="https://leetcode.com/u/vedantere370/" 
              target="_blank"
              className="text-clrgray hover:text-primary transition-colors"
            >
              <SiLeetcode size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer