// ─────────────────────────────────────────
// LoadingSpinner
// Shown while auth state is loading or
// while API calls are in progress
// ─────────────────────────────────────────
const LoadingSpinner = ({ message = 'Loading...' }) => {
  return (
    <div style={{
      display:         'flex',
      flexDirection:   'column',
      alignItems:      'center',
      justifyContent:  'center',
      minHeight:       '100vh',
      backgroundColor: '#FAFAF8',
      gap:             '16px',
    }}>
      {/* Spinner ring */}
      <div style={{
        width:        '44px',
        height:       '44px',
        border:       '3px solid #E8E6E1',
        borderTop:    '3px solid #1a1a1a',
        borderRadius: '50%',
        animation:    'spin 0.8s linear infinite',
      }} />

      {/* Message */}
      <p style={{
        fontFamily: '"Playfair Display", Georgia, serif',
        fontSize:   '14px',
        color:      '#888',
        letterSpacing: '0.5px',
      }}>
        {message}
      </p>

      {/* Inject the keyframe animation */}
      <style>{`
        @keyframes spin {
          0%   { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default LoadingSpinner;
