'use client';

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    // Set dark mode as default
    document.documentElement.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  }, []);

  const toggleDarkMode = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDarkMode(true);
    }
  };

  return (
    <nav className="absolute top-8 left-0 w-full z-50 px-6 py-4 lg:px-16 flex items-center justify-between bg-white dark:bg-black transition-colors">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="relative w-8 h-8">
          <Image
            src="/log.svg"
            alt="Logo Icon"
            fill
            className="object-contain dark:brightness-0 dark:invert"
          />
        </div>
        <div className="relative w-[100px] h-[24px]">
          <Image
            src="/globexp.svg"
            alt="GLOBEXP"
            fill
            className="object-contain object-left dark:brightness-0 dark:invert"
          />
        </div>
      </div>

      {/* Right Icon */}
      <button 
        onClick={toggleDarkMode}
        className="text-black dark:text-white hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
        aria-label="Toggle Dark Mode"
      >
        {isDarkMode ? (
          // Sun Icon
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        ) : (
          // Moon Icon
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
        )}
      </button>
    </nav>
  );
}
