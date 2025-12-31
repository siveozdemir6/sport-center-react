import { Link } from 'react-router-dom';

const HeroButtons = () => {
  return (
    <div className="hero-buttons">
      <Link to="/join-us" className="btn-primary">Sign Up</Link>
      <a href="#classes" className="btn-secondary">Details</a>
    </div>
  );
};

export default HeroButtons;
