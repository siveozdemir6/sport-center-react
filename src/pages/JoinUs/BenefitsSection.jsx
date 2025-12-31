const benefits = [
  {
    id: 1,
    title: 'Expert Trainers',
    description: 'Work with certified professionals'
  },
  {
    id: 2,
    title: 'Modern Equipment',
    description: 'State-of-the-art fitness machines'
  },
  {
    id: 3,
    title: 'Flexible Hours',
    description: 'Open 6 AM to 10 PM daily'
  },
  {
    id: 4,
    title: 'Group Classes',
    description: 'Join exciting group workouts'
  }
];

const BenefitsSection = () => {
  return (
    <div className="benefits-section">
      <h3>Membership Benefits</h3>
      <div className="benefits-grid">
        {benefits.map((benefit) => (
          <div key={benefit.id} className="benefit-card">
            <h4>{benefit.title}</h4>
            <p>{benefit.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BenefitsSection;
