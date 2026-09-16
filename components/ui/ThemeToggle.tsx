"use client";

import { useEffect, useState } from "react";
import { FaSun, FaMoon } from "react-icons/fa";

export default function ThemeToggle({
  className = "",
}: {
  className?: string;
}) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = typeof window !== "undefined" ? localStorage.getItem("theme") : null;
    const initialTheme = (stored === "light" || stored === "dark") ? stored : "light";

    setTheme(initialTheme);
    document.documentElement.dataset.theme = initialTheme;
    document.documentElement.classList.toggle("dark", initialTheme === "dark");
  }, []);

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("theme", next);
    document.documentElement.dataset.theme = next;
    document.documentElement.classList.toggle("dark", next === "dark");
  }

  if (!mounted) {
    return (
      <div className={`h-8 w-8 sm:h-9 sm:w-9 rounded-full ${className}`} />
    );
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={`
        flex h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 items-center justify-center
        rounded-full
        text-slate-700 dark:text-amber-400
        hover:bg-slate-100 dark:hover:bg-slate-800/80
        transition-all duration-300
        cursor-pointer
        ${className}
      `}
      aria-label="Toggle light or dark theme"
      title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
    >
      {theme === "dark" ? (
        <FaSun className="text-sm sm:text-base text-amber-400 transition-transform hover:rotate-45" />
      ) : (
        <FaMoon className="text-sm sm:text-base text-indigo-600 transition-transform hover:-rotate-12" />
      )}
    </button>
  );
}
