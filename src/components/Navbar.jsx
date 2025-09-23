import { useNavigate, useLocation } from 'react-router-dom';
import { navigateAndScroll } from '../utils/scrollUtils';
import mainLogo from '/mainLogo.png'

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (sectionId) => {
    navigateAndScroll(sectionId, navigate);
  };

  return (
    <header className="max-w-screen-lg mx-auto px-4 py-6">
      <nav className="flex justify-between items-center">
        {/* Logo */}
        <div>
          <button onClick={() => handleNavClick('home')}>
            <img className="" src={mainLogo} alt="" />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex">
          <ul className="flex gap-8 text-md">
            <li>
              <button onClick={() => handleNavClick('home')}>
                <span className="text-purple-500">#</span>
                <span className="text-gray-400 hover:text-gray-200">home</span>
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('about')}>
                <span className="text-purple-500">#</span>
                <span className="text-gray-400 hover:text-gray-200">about</span>
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('projects')}>
                <span className="text-purple-500">#</span>
                <span className="text-gray-400 hover:text-gray-200">projects</span>
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('skills')}>
                <span className="text-purple-500">#</span>
                <span className="text-gray-400 hover:text-gray-200">skills</span>
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('contact')}>
                <span className="text-purple-500">#</span>
                <span className="text-gray-400 hover:text-gray-200">contact</span>
              </button>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;