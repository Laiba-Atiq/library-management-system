import { FiMoon, FiSun } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

const ThemeToggle = () => {
  const { isSpace, toggleTheme } = useTheme();

  return (
    <>
      {!isSpace && (
        <div className="library-backdrop" aria-hidden="true">
          <div className="library-air-book library-air-book-one" />
          <div className="library-air-book library-air-book-two" />
          <div className="library-air-book library-air-book-three" />
          <div className="library-air-book library-air-book-four" />
        </div>
      )}

      {isSpace && (
        <div className="space-backdrop" aria-hidden="true">
          <div className="space-stars stars-layer-one" />
          <div className="space-stars stars-layer-two" />
          <div className="space-stars stars-layer-three" />

          <div className="space-drift-planet drift-planet-one" />
          <div className="space-drift-planet drift-planet-two" />
          <div className="space-drift-planet drift-planet-three" />

          <div className="space-asteroid asteroid-one" />
          <div className="space-asteroid asteroid-two" />
          <div className="space-asteroid asteroid-three" />
          <div className="space-asteroid asteroid-four" />
        </div>
      )}

      <button
        type="button"
        onClick={toggleTheme}
        className="theme-toggle"
        title={isSpace ? 'Switch to library theme' : 'Switch to space theme'}
      >
        <span className="theme-toggle-icon">
          {isSpace ? <FiSun size={18} /> : <FiMoon size={18} />}
        </span>
        <span>{isSpace ? 'Library' : 'Space'}</span>
      </button>
    </>
  );
};

export default ThemeToggle;
