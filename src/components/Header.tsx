import { MoonIcon, SunIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import "./Header.css";

const getThemeColor = () =>
  localStorage.theme ??
  (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

export default function Header() {
  const [isDark, setIsDark] = useState(() => getThemeColor() === "dark");

  const toggleTheme = () => {
    const nextColor = isDark ? "light" : "dark";
    localStorage.theme = nextColor;
    document.documentElement.style.colorScheme = nextColor;
    setIsDark(!isDark);
  };

  return (
    <header>
      <div className="site-title">
        <a href="/">HTTP Context</a>
      </div>
      <nav>
        <a href="/">Demo</a>
        <a href="/about">About</a>
      </nav>
      <button
        className="theme-toggle"
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      >
        {isDark ? <MoonIcon /> : <SunIcon />}
      </button>
    </header>
  );
}
