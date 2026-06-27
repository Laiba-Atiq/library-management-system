import { useState } from 'react';

// ─────────────────────────────────────────
// StarRating Component
//
// TWO modes:
// 1. Display mode (default) — just shows stars
//    <StarRating rating={4.5} />
//
// 2. Interactive mode — user can click to rate
//    <StarRating rating={3} interactive onChange={(val) => setRating(val)} />
// ─────────────────────────────────────────
const StarRating = ({
  rating      = 0,       // current rating value (0–5)
  interactive = false,   // if true, user can click to change
  onChange    = null,    // callback when user clicks a star: (newRating) => {}
  size        = 18,      // star size in px
  showValue   = false,   // show numeric value next to stars e.g. "4.5"
  count       = null,    // show review count e.g. "(12)"
}) => {
  const [hovered, setHovered] = useState(0); // which star is being hovered

  const displayRating = interactive && hovered ? hovered : rating;

  const getStarType = (starIndex) => {
    const val = displayRating;
    if (val >= starIndex)          return 'full';
    if (val >= starIndex - 0.5)    return 'half';
    return 'empty';
  };

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>

      {/* Stars */}
      <div style={{ display: 'flex', gap: '2px' }}>
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            onClick={interactive && onChange ? () => onChange(star) : undefined}
            onMouseEnter={interactive ? () => setHovered(star) : undefined}
            onMouseLeave={interactive ? () => setHovered(0)    : undefined}
            style={{
              fontSize:  `${size}px`,
              cursor:    interactive ? 'pointer' : 'default',
              transition: 'transform 0.1s ease',
              display:   'inline-block',
              transform: interactive && hovered === star ? 'scale(1.2)' : 'scale(1)',
              userSelect: 'none',
            }}
          >
            {getStarType(star) === 'full'  ? '★' :
             getStarType(star) === 'half'  ? '⯨' : '☆'}
          </span>
        ))}
      </div>

      {/* Numeric value */}
      {showValue && (
        <span style={{
          fontSize:   `${size * 0.75}px`,
          fontWeight: '600',
          color:      'var(--color-text-secondary)',
          marginLeft: '2px',
        }}>
          {Number(rating).toFixed(1)}
        </span>
      )}

      {/* Review count */}
      {count !== null && (
        <span style={{
          fontSize: `${size * 0.7}px`,
          color:    'var(--color-text-muted)',
        }}>
          ({count})
        </span>
      )}

    </div>
  );
};

// ─────────────────────────────────────────
// Star color helper (used inline)
// Returns gold for filled, gray for empty
// ─────────────────────────────────────────
const getColor = (type) => {
  if (type === 'full')  return '#F59E0B';
  if (type === 'half')  return '#F59E0B';
  return '#D1D5DB';
};

export default StarRating;
