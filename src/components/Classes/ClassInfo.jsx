const ClassInfo = ({ title, description, schedule }) => {
  return (
    <div className="class-info">
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="class-schedule">
        <h4>Schedule:</h4>
        {schedule.map((item, index) => (
          <p key={index}>{item}</p>
        ))}
      </div>
    </div>
  );
};

export default ClassInfo;
