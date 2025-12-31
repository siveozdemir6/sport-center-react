import ReviewerImage from './ReviewerImage';
import ReviewerInfo from './ReviewerInfo';
import ReviewText from './ReviewText';

const ReviewCard = ({ review }) => {
  return (
    <div className="review-card">
      <div className="review-header">
        <ReviewerImage src={review.image} alt={review.name} />
        <ReviewerInfo name={review.name} title={review.title} />
      </div>
      <ReviewText text={review.text} />
      <div className="review-decoration"></div>
    </div>
  );
};

export default ReviewCard;
