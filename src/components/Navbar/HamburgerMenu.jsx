const HamburgerMenu = ({ isOpen, onClick }) => {
  return (
    <button
      className={`hamburger ${isOpen ? 'active' : ''}`}
      onClick={onClick}
      aria-label="Toggle menu"
    >
      <span className="bar"></span>
      <span className="bar"></span>
      <span className="bar"></span>
    </button>
  );
};

export default HamburgerMenu;
