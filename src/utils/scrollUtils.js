// Check if we're on the homepage
export const isOnHomepage = () => {
  return window.location.pathname === '/';
};

// Scroll to section (existing function)
export const scrollToSection = (sectionId) => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }
};

// Navigate to homepage and then scroll
export const navigateAndScroll = (sectionId, navigate) => {
  if (isOnHomepage()) {
    
    scrollToSection(sectionId);
  } else {
    
    navigate('/');
    
    setTimeout(() => {
      scrollToSection(sectionId);
    }, 100);
  }
};