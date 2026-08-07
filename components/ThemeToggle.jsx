"use client";

export default function ThemeToggle({
  theme,
  setTheme,
}) {
  const isDark = theme === "dark";

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <div className="theme-toggle">

      <button
        type="button"
        onClick={toggleTheme}
        aria-label="Toggle theme"
      >
        {isDark ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

    </div>
  );
}