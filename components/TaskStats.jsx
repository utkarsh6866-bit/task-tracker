"use client";

export default function TaskStats({ tasks }) {
  const total = tasks.length;

  const completed = tasks.filter(
    (task) => task.completed
  ).length;

  const pending = total - completed;

  return (
    <section className="stats">

      <div className="stat-card total">
        <div className="stat-icon">
          📋
        </div>

        <h2>{total}</h2>

        <p>Total Tasks</p>
      </div>

      <div className="stat-card completed">
        <div className="stat-icon">
          ✨
        </div>

        <h2>{completed}</h2>

        <p>Completed</p>
      </div>

      <div className="stat-card pending">
        <div className="stat-icon">
          ⏳
        </div>

        <h2>{pending}</h2>

        <p>Pending</p>
      </div>

    </section>
  );
}