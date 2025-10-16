import React, { useEffect, useState } from 'react';

const ThemeToggle: React.FC = () => {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved) {
      const prefersDark = saved === 'dark';
      setIsDark(prefersDark);
      document.documentElement.classList.toggle('dark', prefersDark);
    } else {
      const prefers = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setIsDark(prefers);
      document.documentElement.classList.toggle('dark', prefers);
    }
  }, []);

  const toggle = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  return (
    <button
      aria-label="Toggle theme"
      onClick={toggle}
      className="glass hover:shadow-glowStrong transition-all rounded-full p-2 text-gray-200 hover:text-white"
    >
      {isDark ? (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M21.64 13a9 9 0 11-10.63-10.6 7 7 0 1010.63 10.6z"/></svg>
      ) : (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M6.76 4.84l-1.8-1.79-1.41 1.41 1.79 1.8 1.42-1.42zm-1.8 11.31l-1.79 1.8 1.41 1.41 1.8-1.79-1.42-1.42zM12 5a7 7 0 100 14 7 7 0 000-14zm8 6h3v2h-3v-2zM1 11h3v2H1v-2zm15.24-6.16l1.79-1.8 1.42 1.42-1.8 1.79-1.41-1.41zM17.66 18.36l1.8 1.79-1.42 1.42-1.79-1.8 1.41-1.41z"/></svg>
      )}
    </button>
  );
};

export default ThemeToggle;


