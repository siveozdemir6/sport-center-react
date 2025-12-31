import ReviewCard from './ReviewCard';
import './Reviews.css';

import client1 from '../../assets/images/client1.jpg';
import client2 from '../../assets/images/client2.jpg';

const reviewsData = [
  {
    id: 1,
    name: 'Diet Expert',
    title: 'CFO',
    text: 'This gym has completely transformed my fitness journey. The trainers are incredibly knowledgeable and supportive. I have seen amazing results in just 3 months!',
    image: client1
  },
  {
    id: 2,
    name: 'Cardio Trainer',
    title: 'CEO',
    text: 'The facilities are top-notch and the community is so welcoming. I love the variety of classes offered. Highly recommend Sport Center to anyone serious about fitness!',
    image: client2
  }
];

const Reviews = () => {
  return (
    <section id="reviews" className="reviews">
      <div className="container">
        <h2 className="section-title">Client Reviews</h2>
        <p className="section-description">
          Hear what our members have to say about their experience
        </p>
        <div className="reviews-grid">
          {reviewsData.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
