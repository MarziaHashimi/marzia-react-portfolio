// src/components/Feedback.jsx
import React, { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "feedbackWall_v1";

function Star({ filled, onClick, onMouseEnter, onMouseLeave, label }) {
  return (
    <button
      type="button"
      className={`star ${filled ? "filled" : ""}`}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      aria-label={label}
    >
      ★
    </button>
  );
}

export default function Feedback() {
  // form state
  const [name, setName] = useState("");
  const [hover, setHover] = useState(0);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [sortBy, setSortBy] = useState("newest"); 
  const [errors, setErrors] = useState({}); 

  // list state
  const [items, setItems] = useState([]);

  // load/persist
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {}
  }, [items]);

  // computed
  const sortedItems = useMemo(() => {
    const copy = [...items];
    if (sortBy === "highest") {
      copy.sort((a, b) => b.rating - a.rating || b.createdAt - a.createdAt);
    } else if (sortBy === "oldest") {
      copy.sort((a, b) => a.createdAt - b.createdAt);
    } else {
      copy.sort((a, b) => b.createdAt - a.createdAt);
    }
    return copy;
  }, [items, sortBy]);

  // submit
  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!name.trim()) newErrors.name = "⚠️ Name is required";
    if (!comment.trim()) newErrors.comment = "⚠️ Comment is required";
    if (rating === 0) newErrors.rating = "⚠️ Rating is required";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const entry = {
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now() + Math.random(),
      name: name.trim(),
      rating,
      comment: comment.trim(),
      createdAt: Date.now(),
    };
    setItems((prev) => [entry, ...prev]);
    setName("");
    setRating(0);
    setHover(0);
    setComment("");
    setErrors({});
  };

  const emptyState = items.length === 0;

  return (
    <section id="feedback" className="feedback">
      <div className="container">
        <h2 className="glow-title">Visitor Feedback</h2>

        {/* Controls */}
        <div className="feedback-controls">
          <div className="sort">
            <label htmlFor="sortBy">Sort by:</label>
            <select
              id="sortBy"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="select"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest rating</option>
              <option value="highest">Highest rating</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        <div className="feedback-grid">
          {/* Form card */}
          <form className="card feedback-form bounce-in" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <label htmlFor="fb-name">Name</label>
              <input
                id="fb-name"
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              {errors.name && <p className="error">{errors.name}</p>}
            </div>

            <div className="form-row">
              <label>Rating</label>
              <div className="stars" role="radiogroup" aria-label="Rating from 1 to 5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    filled={n <= (hover || rating)}
                    onClick={() => setRating(n)}
                    onMouseEnter={() => setHover(n)}
                    onMouseLeave={() => setHover(0)}
                    label={`${n} star${n > 1 ? "s" : ""}`}
                  />
                ))}
              </div>
              {errors.rating && <p className="error">{errors.rating}</p>}
              <p className="hint small fade-in">
                {rating === 5 && "Legendary choice 🌟"}
                {rating === 4 && "Great! 🙌"}
                {rating === 3 && "Good 🙂"}
                {rating === 2 && "Could be better 🤔"}
                {rating === 1 && "Ouch! 😅"}
                {rating === 0 && "Click a star to rate"}
              </p>
            </div>

            <div className="form-row">
              <label htmlFor="fb-comment">Comment</label>
              <textarea
                id="fb-comment"
                rows="4"
                placeholder="Share your thoughts…"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />
              {errors.comment && <p className="error">{errors.comment}</p>}
            </div>

            <button
              type="submit"
              className="btn-primary"
              title={!name.trim() || !comment.trim() || rating === 0 ? "Fill all fields" : "Submit"}
            >
              Submit Feedback
            </button>

            <p className="tiny-note">Interactive emojis supported 🎉🔥✨</p>
          </form>

          {/* List card(s) */}
          <div className="feedback-list">
            {emptyState ? (
              <div className="card empty fade-in">
                <p>No feedback yet. Be the first to leave a comment! 💬</p>
              </div>
            ) : (
              sortedItems.map((it) => (
                <article key={it.id} className="card feedback-item fade-in">
                  <header className="fb-head">
                    <div className="fb-name">{it.name}</div>
                    <div className="fb-rating" aria-label={`${it.rating} stars`}>
                      {"★".repeat(it.rating)}
                      {"☆".repeat(5 - it.rating)}
                    </div>
                  </header>

                  <p className="fb-comment">
                    {it.comment}
                    {it.rating === 5 && (
                      <span className="featured-badge" title="Featured">
                        🌟 Featured
                      </span>
                    )}
                  </p>

                  <footer className="fb-meta">
                    <span className="time">
                      {new Date(it.createdAt).toLocaleString()}
                    </span>
                    <span className={`pill r${it.rating}`}>
                      {it.rating === 5
                        ? "Outstanding"
                        : it.rating === 4
                        ? "Great"
                        : it.rating === 3
                        ? "Good"
                        : it.rating === 2
                        ? "Fair"
                        : "Poor"}
                    </span>
                  </footer>
                </article>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
