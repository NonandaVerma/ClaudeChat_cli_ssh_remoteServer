import  { useEffect, useState } from 'react';
import { HiMoon, HiSun } from 'react-icons/hi';

const ThemeToggle = () => {
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <button 
      onClick={() => setDarkMode(!darkMode)}
      className="flex items-center justify-center p-2 rounded-xl transition-all duration-300 hover:bg-white/10 active:scale-90 outline-none"
    >
      <div className="relative w-6 h-6 flex items-center justify-center overflow-hidden">
        <HiSun size={22} className={`absolute transition-all duration-500 transform ${darkMode ? '-translate-y-10 rotate-90 opacity-0' : 'translate-y-0 rotate-0 text-brand-orange opacity-100'}`} />
        <HiMoon size={22} className={`absolute transition-all duration-500 transform ${darkMode ? 'translate-y-0 rotate-0 text-brand-orange opacity-100' : 'translate-y-10 -rotate-90 opacity-0'}`} />
      </div>
    </button>
  );
};

export default ThemeToggle;