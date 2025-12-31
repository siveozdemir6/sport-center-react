const ReviewerInfo = ({ name, title }) => {
  return (
    <div className="reviewer-info">
      <h4>{name}</h4>
      <span>{title}</span>
    </div>
  );
};

export default ReviewerInfo;
