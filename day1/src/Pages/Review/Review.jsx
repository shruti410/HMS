import React, { useState, useEffect } from 'react';
import './Review.css';

const Review = () => {
  const [reviews, setReviews] = useState([]);
  const [form, setForm] = useState({ name: '', comment: '', rating: 0 });

  useEffect(() => {
    const saved = localStorage.getItem('hospitalReviews');
    if (saved) setReviews(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('hospitalReviews', JSON.stringify(reviews));
  }, [reviews]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.name && form.comment && form.rating > 0) {
      setReviews([{ ...form }, ...reviews]);
      setForm({ name: '', comment: '', rating: 0 });
    }
  };

  return (
    <div className="containersss">
      <h1>🩺 JIS@Hospital - Patient Review</h1>

      <form className="review-forms" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />

        <textarea
          placeholder="Share your experience..."
          value={form.comment}
          onChange={(e) => setForm({ ...form, comment: e.target.value })}
          required
        />

        <div className="stars">
          {[1, 2, 3, 4, 5].map((n) => (
            <span
              key={n}
              className={n <= form.rating ? 'star filled' : 'star'}
              onClick={() => setForm({ ...form, rating: n })}
            >
              ★
            </span>
          ))}
        </div>

        <button type="submit">Submit Review</button>
      </form>
<div className='mainreview'>
      <h2>🌟 Patient Reviews</h2>
</div>
      {reviews.length === 0 ? (
        <p>No reviews yet. Be the first to review!</p>
      ) : (
        <div className="review-grid">
          {reviews.map((rev, index) => (
            <div className="cardss" key={index}>
              <h3>{rev.name}</h3>
              <div className="star-display">
                {[1, 2, 3, 4, 5].map((n) => (
                  <span key={n} className={n <= rev.rating ? 'star filled' : 'star'}>
                    ★
                  </span>
                ))}
              </div>
              <p>"{rev.comment}"</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Review;