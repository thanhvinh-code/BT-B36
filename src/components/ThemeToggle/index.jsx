import React from 'react';
import useTheme from '../../hooks/useTheme';

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      className="px-3 py-1.5 rounded-xl bg-black/10 hover:bg-black/20 text-white dark:bg-white/10 dark:hover:bg-white/20 dark:text-white transition"
      title="Toggle theme"
    >
      {theme === 'dark' ? '🌙' : '☀️'}
    </button>
  );
}
