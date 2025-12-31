import HeroContent from './HeroContent';
import HeroButtons from './HeroButtons';
import './Hero.css';

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero-overlay">
        <div className="container">
          <HeroContent />
          <HeroButtons />
        </div>
      </div>
    </section>
  );
};

export default Hero;
