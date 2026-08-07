"use client";

export default function Header() {
  const today = new Date();

  const formattedDate = today.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="header">

      <div className="header-badge">
        TASK MANAGEMENT
      </div>

      <h1>
        Task<span>Flow</span>
      </h1>

      <p className="welcome">
        Organize your work. Stay focused.
      </p>

      <p className="header-description">
        Manage your daily tasks, track your progress,
        and keep everything organized in one simple
        workspace.
      </p>

      <div className="current-date">
        📅 {formattedDate}
      </div>

    </header>
  );
}