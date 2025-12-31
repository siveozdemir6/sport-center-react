const StatCard = ({ number, label, isVisible }) => {
  return (
    <div className="stat-card">
      <h3 className="stat-number" data-target={number}>
        {isVisible ? number : 0}
      </h3>
      <p className="stat-label">{label}</p>
    </div>
  );
};

export default StatCard;
