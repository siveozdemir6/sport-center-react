const ReviewerImage = ({ src, alt }) => {
  return (
    <div className="reviewer-image">
      <img src={src} alt={alt} />
    </div>
  );
};

export default ReviewerImage;
