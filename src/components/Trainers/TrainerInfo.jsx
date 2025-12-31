const TrainerInfo = ({ name, specialty }) => {
  return (
    <div className="trainer-info">
      <h3>{name}</h3>
      <p>{specialty}</p>
    </div>
  );
};

export default TrainerInfo;
