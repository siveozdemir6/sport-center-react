import { useState, useEffect, useRef } from 'react';
import StatsContainer from './StatsContainer';
import './Stats.css';

const Stats = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState([0, 0, 0, 0]);
  const sectionRef = useRef(null);
  const hasAnimated = useRef(false);

  const targetNumbers = [325, 405, 305, 705];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            setIsVisible(true);
            animateNumbers();
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const animateNumbers = () => {
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;

    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;

      setCounts(
        targetNumbers.map((target) => Math.floor(target * progress))
      );

      if (currentStep >= steps) {
        clearInterval(interval);
        setCounts(targetNumbers);
      }
    }, stepDuration);
  };

  return (
    <section className="stats" ref={sectionRef}>
      <div className="container">
        <div className="stats-grid">
          {targetNumbers.map((number, index) => (
            <div key={index} className="stat-card">
              <h3 className="stat-number">{counts[index]}</h3>
              <p className="stat-label">
                {['Courses', 'Work Outs', 'Working Hours', 'Happy Clients'][index]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
