import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../../components/Navbar';
import StarRating from '../../components/StarRating';
import API from '../../api/axios';

const BookDetail = () => {
  const { id } = useParams();
  const { isLoggedIn, isMember, isAdmin } = useAuth();
  const navigate = useNavigate();

  const [book, setBook]             = useState(null);
  const [availability, setAvail]    = useState(null);
  const [reviews, setReviews]       = useState([]);
  const [rating, setRating]         = useState(null);
  const [loading, setLoading]       = useState(true);
  const [actionMsg, setActionMsg]   = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  // Review form state
  const [reviewForm, setReviewForm]   = useState({ rating: 0, reviewText: '' });
  const [reviewMsg, setReviewMsg]     = useState(null);
  const [showReviewForm, setShowReviewForm] = useState(false);

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      try {
        const [bookRes, availRes, reviewsRes] = await Promise.all([
          API.get(`/books/${id}`),
          API.get(`/books/${id}/availability`),
          API.get(`/books/${id}/reviews`),
        ]);
        setBook(bookRes.data);
        setAvail(availRes.data);
        setReviews(reviewsRes.data);

        try {
          const ratingRes = await API.get(`/books/${id}/rating`);
          setRating(ratingRes.data);
        } catch { setRating(null); }

      } catch { navigate('/'); }
      setLoading(false);
    };
    fetchAll();
  }, [id]);

  const handleAction = async (action) => {
    if (!isLoggedIn) { navigate('/login'); return; }
    setActionLoading(true);
    setActionMsg(null);
    try {
      if (action === 'borrow') {
        await API.post('/member/borrow', { bookID: parseInt(id) });
        setActionMsg({ type: 'success', text: 'Book borrowed successfully! Check My Books.' });
      } else if (action === 'reserve') {
        await API.post('/member/reserve', { bookID: parseInt(id) });
        setActionMsg({ type: 'success', text: 'Book reserved successfully!' });
      }
      const availRes = await API.get(`/books/${id}/availability`);
      setAvail(availRes.data);
    } catch (err) {
      setActionMsg({ type: 'error', text: err.response?.data?.error || 'Action failed.' });
    }
    setActionLoading(false);
  };

  const handleReview = async (e) => {
    e.preventDefault();
    setReviewMsg(null);
    try {
      await API.post('/member/reviews', { bookID: parseInt(id), rating: reviewForm.rating, reviewText: reviewForm.reviewText });
      setReviewMsg({ type: 'success', text: 'Review submitted!' });
      setShowReviewForm(false);
      const reviewsRes = await API.get(`/books/${id}/reviews`);
      setReviews(reviewsRes.data);
    } catch (err) {
      setReviewMsg({ type: 'error', text: err.response?.data?.error || 'Could not submit review.' });
    }
  };

  if (loading) return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />
      <div style={{ paddingTop: '120px', textAlign: 'center', color: 'var(--color-text-muted)' }}>Loading...</div>
    </div>
  );

  if (!book) return null;

  const canBorrow  = availability?.AvailabilityStatus === 'Available';
  const canReserve = availability?.AvailabilityStatus === 'Fully Borrowed';

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg)' }}>
      <Navbar />
      <div className="container" style={{ paddingTop: 'calc(var(--navbar-height) + 48px)', paddingBottom: '60px' }}>

        {/* Book Header */}
        <div className="animate-fadeInUp" style={{
          display: 'grid', gridTemplateColumns: '220px 1fr', gap: '48px',
          background: 'var(--color-bg-card)', borderRadius: 'var(--radius-xl)',
          padding: '40px', border: '1px solid var(--color-border)',
          boxShadow: 'var(--shadow-md)', marginBottom: '24px',
        }}>
          {/* Cover */}
          <div style={{
            background: 'linear-gradient(135deg, var(--color-bg-subtle), var(--color-border))',
            borderRadius: 'var(--radius-lg)', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            fontSize: '80px', minHeight: '280px',
          }}>
            📖
          </div>

          {/* Info */}
          <div>
            <span className="badge badge-neutral" style={{ marginBottom: '12px' }}>{book.CategoryName}</span>
            <h1 style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', marginBottom: '8px' }}>{book.Title}</h1>
            <p style={{ fontSize: '16px', marginBottom: '4px' }}>by <strong>{book.Author}</strong></p>
            <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginBottom: '20px' }}>ISBN: {book.ISBN}</p>

            {/* Rating */}
            {rating && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                <StarRating rating={parseFloat(rating.AverageRating)} showValue size={20} count={rating.TotalReviews} />
              </div>
            )}

            {/* Availability */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '8px 16px', borderRadius: 'var(--radius-pill)',
              background: canBorrow ? 'var(--color-success-bg)' : 'var(--color-warning-bg)',
              marginBottom: '24px',
            }}>
              <span style={{ fontSize: '14px', fontWeight: '600',
                color: canBorrow ? 'var(--color-success)' : 'var(--color-warning)' }}>
                {availability?.AvailabilityStatus}
              </span>
              <span style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>
                · {availability?.AvailableCopies}/{availability?.TotalCopies} copies
              </span>
              {availability?.PeopleWaiting > 0 && (
                <span style={{ fontSize: '13px', color: 'var(--color-warning)' }}>
                  · {availability.PeopleWaiting} waiting
                </span>
              )}
            </div>

            {/* Action message */}
            {actionMsg && (
              <div style={{
                padding: '12px 16px', borderRadius: 'var(--radius-md)', marginBottom: '16px',
                background: actionMsg.type === 'success' ? 'var(--color-success-bg)' : 'var(--color-danger-bg)',
                color: actionMsg.type === 'success' ? 'var(--color-success)' : 'var(--color-danger)',
                fontSize: '14px',
              }}>
                {actionMsg.type === 'success' ? '✓' : '✗'} {actionMsg.text}
              </div>
            )}

            {/* Action Buttons */}
            {(isLoggedIn && (isMember || isAdmin)) ? (
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                {canBorrow && (
                  <button onClick={() => handleAction('borrow')} disabled={actionLoading} className="btn-primary">
                    {actionLoading ? 'Processing...' : '📖 Borrow Book'}
                  </button>
                )}
                {canReserve && (
                  <button onClick={() => handleAction('reserve')} disabled={actionLoading} className="btn-outline">
                    {actionLoading ? 'Processing...' : '🔖 Reserve'}
                  </button>
                )}
                <button onClick={() => setShowReviewForm(!showReviewForm)} className="btn-ghost">
                  ⭐ Write Review
                </button>
              </div>
            ) : !isLoggedIn ? (
              <button onClick={() => navigate('/login')} className="btn-primary">
                Sign in to Borrow
              </button>
            ) : null}
          </div>
        </div>

        {/* Review Form */}
        {showReviewForm && isLoggedIn && (
          <div className="card animate-fadeInUp" style={{ marginBottom: '24px' }}>
            <h3 style={{ marginBottom: '16px' }}>Write a Review</h3>
            {reviewMsg && (
              <div style={{
                padding: '10px 14px', borderRadius: 'var(--radius-md)', marginBottom: '14px',
                background: reviewMsg.type === 'success' ? 'var(--color-success-bg)' : 'var(--color-danger-bg)',
                color: reviewMsg.type === 'success' ? 'var(--color-success)' : 'var(--color-danger)',
                fontSize: '14px',
              }}>
                {reviewMsg.text}
              </div>
            )}
            <form onSubmit={handleReview}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '8px', color: 'var(--color-text-secondary)' }}>
                  Your Rating
                </label>
                <StarRating
                  rating={reviewForm.rating}
                  interactive
                  onChange={(val) => setReviewForm({ ...reviewForm, rating: val })}
                  size={28}
                />
              </div>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '8px', color: 'var(--color-text-secondary)' }}>
                  Review (optional)
                </label>
                <textarea
                  value={reviewForm.reviewText}
                  onChange={e => setReviewForm({ ...reviewForm, reviewText: e.target.value })}
                  placeholder="Share your thoughts about this book..."
                  rows={4}
                  style={{
                    width: '100%', padding: '12px 16px',
                    background: 'var(--color-bg)', border: '1.5px solid var(--color-border)',
                    borderRadius: 'var(--radius-md)', fontFamily: 'var(--font-body)',
                    fontSize: '14px', color: 'var(--color-text-primary)',
                    outline: 'none', resize: 'vertical',
                  }}
                />
              </div>
              <button type="submit" className="btn-primary" disabled={!reviewForm.rating}>
                Submit Review
              </button>
            </form>
          </div>
        )}

        {/* Reviews Section */}
        <div className="card animate-fadeInUp">
          <h3 style={{ marginBottom: '20px' }}>
            Reviews {reviews.length > 0 && <span style={{ fontSize: '14px', color: 'var(--color-text-muted)', fontFamily: 'var(--font-body)', fontWeight: 400 }}>({reviews.length})</span>}
          </h3>
          {reviews.length === 0 ? (
            <p style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}>
              No reviews yet. Be the first to review this book!
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {reviews.map(review => (
                <div key={review.ReviewID} style={{
                  padding: '16px', background: 'var(--color-bg-subtle)',
                  borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{
                        width: '32px', height: '32px', background: 'var(--color-accent)',
                        borderRadius: '50%', display: 'flex', alignItems: 'center',
                        justifyContent: 'center', color: '#fff', fontSize: '12px', fontWeight: '600',
                      }}>
                        {review.ReviewerName?.[0]}
                      </div>
                      <div>
                        <div style={{ fontWeight: '600', fontSize: '14px' }}>{review.ReviewerName}</div>
                        <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
                          {new Date(review.ReviewDate).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    <StarRating rating={review.Rating} size={14} />
                  </div>
                  {review.ReviewText && (
                    <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)', lineHeight: '1.6' }}>
                      {review.ReviewText}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookDetail;