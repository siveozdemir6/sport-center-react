import { useState, useEffect } from 'react';
import Logo from './Logo';
import NavLinks from './NavLinks';
import JoinButton from './JoinButton';
import HamburgerMenu from './HamburgerMenu';
import './Navbar.css';

const Navbar = ({ alwaysBlue = false }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className={`navbar ${isScrolled || alwaysBlue ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <Logo />
        <NavLinks isOpen={isMenuOpen} onLinkClick={closeMenu} />
        <JoinButton />
        <HamburgerMenu isOpen={isMenuOpen} onClick={toggleMenu} />
      </div>
    </nav>
  );
};

export default Navbar;
