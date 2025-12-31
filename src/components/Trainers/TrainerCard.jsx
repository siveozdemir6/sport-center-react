import TrainerImage from './TrainerImage';
import TrainerInfo from './TrainerInfo';

const TrainerCard = ({ trainer }) => {
  return (
    <div className="trainer-card">
      <TrainerImage src={trainer.image} alt={trainer.name} />
      <div className="trainer-overlay">
        <TrainerInfo name={trainer.name} specialty={trainer.specialty} />
      </div>
    </div>
  );
};

export default TrainerCard;
