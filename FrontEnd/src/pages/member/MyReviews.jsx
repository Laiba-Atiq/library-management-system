import { useState, useEffect } from 'react';
import { FiStar } from 'react-icons/fi';
import StarRating from '../../components/StarRating';
import API from '../../api/axios';

const MyReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    API.get('/member/reviews')
      .then((res) => setReviews(res.data))
      .catch((err) => {
        console.error(err);
        setError('Failed to load reviews.');
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="member-page animate-fadeInUp">
      <style>{reviewStyles}</style>

      <h1 style={{ marginBottom: '8px' }}>My Reviews</h1>
      <p style={{ marginBottom: '28px' }}>Reviews you have written</p>

      {error && <div className="member-alert error">{error}</div>}

      {loading ? (
        <p style={{ color: 'var(--color-text-muted)' }}>Loading reviews...</p>
      ) : reviews.length === 0 ? (
        <div className="member-card member-empty">
          <div className="member-empty-icon">
            <FiStar size={28} />
          </div>
          <h3>No reviews yet</h3>
          <p>After returning a book, you can write a review from the book page.</p>
        </div>
      ) : (
        <div className="review-list">
          {reviews.map((review) => (
            <div key={review.ReviewID} className="member-card review-card">
              <div className="review-head">
                <div>
                  <h3>{review.Title}</h3>
                  <p>{new Date(review.ReviewDate).toLocaleDateString()}</p>
                </div>
                <StarRating rating={review.Rating} size={16} />
              </div>

              {review.ReviewText && <p className="review-text">{review.ReviewText}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const reviewStyles = `
.member-empty {
  min-height: 330px;
  padding: 60px 24px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.member-empty-icon {
  width: 62px;
  height: 62px;
  margin-bottom: 18px;
  border-radius: 19px;
  background: linear-gradient(135deg, #1A1A1A, #6B5C49);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 18px 34px rgba(0,0,0,0.14);
}

.member-empty h3 {
  margin-bottom: 8px;
}

.member-empty p {
  color: var(--color-text-secondary);
}

.member-alert {
  padding: 12px 16px;
  border-radius: var(--radius-md);
  margin-bottom: 20px;
  font-size: 14px;
  font-weight: 700;
}

.member-alert.error {
  background: var(--color-danger-bg);
  color: var(--color-danger);
  border: 1px solid #FCA5A5;
}

.review-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.review-card {
  padding: 24px;
}

.review-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 18px;
  margin-bottom: 12px;
}

.review-head h3 {
  margin-bottom: 4px;
}

.review-head p {
  font-size: 12px;
  color: var(--color-text-muted);
}

.review-text {
  color: var(--color-text-secondary);
  line-height: 1.7;
}
`;

export default MyReviews;
