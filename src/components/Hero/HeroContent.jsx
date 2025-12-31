import HeroBadge from './HeroBadge';

const HeroContent = () => {
  return (
    <div className="hero-content">
      <HeroBadge text="Welcome to Sport Center" />
      <h1>Group Practice With Trainer</h1>
      <div className="hero-text-box">
        <p>
          Join our expert-led group workouts and transform your fitness journey.
          Experience the power of community training with professional guidance.
        </p>
      </div>
    </div>
  );
};

export default HeroContent;
