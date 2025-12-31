import TrainerCard from './TrainerCard';
import './Trainers.css';

import trainer1 from '../../assets/images/trainer1.jpg';
import trainer2 from '../../assets/images/trainer2.jpg';
import trainer3 from '../../assets/images/trainer3.jpg';

const trainersData = [
  {
    id: 1,
    name: 'Emma Johnson',
    specialty: 'Functional Training',
    image: trainer1
  },
  {
    id: 2,
    name: 'Michael Scott',
    specialty: 'Strength & Conditioning',
    image: trainer2
  },
  {
    id: 3,
    name: 'Jane Darren',
    specialty: 'Cardio & HIIT',
    image: trainer3
  }
];

const Trainers = () => {
  return (
    <section id="trainers" className="trainers">
      <div className="container">
        <h2 className="section-title">Our Trainers</h2>
        <p className="section-description">
          Meet our expert trainers dedicated to helping you achieve your fitness goals
        </p>
        <div className="trainers-grid">
          {trainersData.map((trainer) => (
            <TrainerCard key={trainer.id} trainer={trainer} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trainers;
