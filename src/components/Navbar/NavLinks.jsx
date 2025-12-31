const NavLinks = ({ isOpen, onLinkClick }) => {
  const handleClick = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      const navbarHeight = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    onLinkClick();
  };

  return (
    <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
      <li><a href="#hero" onClick={(e) => handleClick(e, 'hero')}>Home</a></li>
      <li><a href="#classes" onClick={(e) => handleClick(e, 'classes')}>Classes</a></li>
      <li><a href="#trainers" onClick={(e) => handleClick(e, 'trainers')}>Trainers</a></li>
      <li><a href="#reviews" onClick={(e) => handleClick(e, 'reviews')}>Reviews</a></li>
      <li><a href="#contact" onClick={(e) => handleClick(e, 'contact')}>Contact</a></li>
    </ul>
  );
};

export default NavLinks;
