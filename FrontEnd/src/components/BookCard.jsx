import { useState } from 'react';
import StarRating from './StarRating';

// ─────────────────────────────────────────
// BookCard
// Used on Home page grid
// Props:
//   book    — book object from API
//   onClick — navigate to book detail
// ─────────────────────────────────────────
const BookCard = ({ book, onClick }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background:    'var(--color-bg-card)',
        border:        `1px solid ${hovered ? 'var(--color-border-hover)' : 'var(--color-border)'}`,
        borderRadius:  'var(--radius-lg)',
        overflow:      'hidden',
        cursor:        'pointer',
        transition:    'var(--transition-normal)',
        transform:     hovered ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow:     hovered ? 'var(--shadow-hover)' : 'var(--shadow-sm)',
      }}
    >
      {/* Book Cover */}
      <div style={{
        height:          '160px',
        background:      'linear-gradient(135deg, var(--color-bg-subtle) 0%, var(--color-border) 100%)',
        display:         'flex',
        alignItems:      'center',
        justifyContent:  'center',
        fontSize:        '52px',
        borderBottom:    '1px solid var(--color-border)',
        position:        'relative',
        overflow:        'hidden',
      }}>
        📖
        {/* Borrowable badge */}
        {book.IsBorrowable === false && (
          <span style={{
            position:      'absolute',
            top:           '10px',
            right:         '10px',
            padding:       '3px 8px',
            background:    'var(--color-warning-bg)',
            color:         'var(--color-warning)',
            borderRadius:  'var(--radius-pill)',
            fontSize:      '11px',
            fontWeight:    '600',
          }}>
            Reference Only
          </span>
        )}
      </div>

      {/* Book Info */}
      <div style={{ padding: '16px' }}>

        {/* Category badge */}
        <span style={{
          display:       'inline-block',
          padding:       '2px 8px',
          background:    'var(--color-bg-subtle)',
          color:         'var(--color-text-muted)',
          borderRadius:  'var(--radius-pill)',
          fontSize:      '11px',
          fontWeight:    '500',
          marginBottom:  '8px',
          letterSpacing: '0.3px',
        }}>
          {book.CategoryName || 'Uncategorized'}
        </span>

        {/* Title */}
        <h4 style={{
          fontSize:      '15px',
          fontWeight:    '600',
          marginBottom:  '4px',
          lineHeight:    '1.3',
          color:         'var(--color-text-primary)',
          display:       '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow:      'hidden',
        }}>
          {book.Title}
        </h4>

        {/* Author */}
        <p style={{
          fontSize:     '13px',
          color:        'var(--color-text-muted)',
          marginBottom: '12px',
        }}>
          {book.Author}
        </p>

        {/* Bottom row: rating + availability */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {book.AverageRating ? (
            <StarRating rating={parseFloat(book.AverageRating)} size={13} showValue />
          ) : (
            <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>No reviews</span>
          )}

          {/* Availability dot */}
          <span style={{
            display:      'flex',
            alignItems:   'center',
            gap:          '4px',
            fontSize:     '12px',
            color:        book.AvailableCopies > 0 ? 'var(--color-success)' : 'var(--color-warning)',
          }}>
            <span style={{
              width:        '7px',
              height:       '7px',
              borderRadius: '50%',
              background:   book.AvailableCopies > 0 ? 'var(--color-success)' : 'var(--color-warning)',
              display:      'inline-block',
            }} />
            {book.AvailableCopies > 0 ? `${book.AvailableCopies} left` : 'Unavailable'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
