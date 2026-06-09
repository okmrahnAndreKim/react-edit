import logo from '@/assets/images/logo_black.svg';
import logo2 from '@/assets/images/logo.svg';
import Gnb from '@/components/common/Gnb';
import { useState } from 'react';

export default function Header() {
  const [isDark, setIsDark] = useState(false);

  function toggleTheme() {
    document.body.classList.toggle('dark');
    setIsDark(!isDark);
  }
  return (
    <header className="h-[100px] dark:bg-[#222] bg-[#ddd] flex items-center px-[30px]">
      <h1 className="shrink-0">
        <a href="#">
          <img src={isDark ? logo2 : logo} alt="한화" />
        </a>
      </h1>
      <Gnb />
      <button
        type="button"
        className="ml-auto btn shrink-0 dark:text-white dark:border-white"
        onClick={toggleTheme}
      >
        Toggle {isDark ? 'Light' : 'Dark'} Theme
      </button>
    </header>
  );
}
