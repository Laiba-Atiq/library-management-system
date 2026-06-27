import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const ThemeContext = createContext(null);

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'library');

  useEffect(() => {
    localStorage.setItem('theme', theme);

    document.documentElement.setAttribute('data-theme', theme);
    document.body.classList.toggle('space-theme', theme === 'space');
    document.body.classList.toggle('library-theme', theme === 'library');
  }, [theme]);

  const value = useMemo(() => ({
    theme,
    isSpace: theme === 'space',
    toggleTheme: () => setTheme((current) => current === 'space' ? 'library' : 'space'),
    setTheme,
  }), [theme]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside ThemeProvider');
  return context;
};
