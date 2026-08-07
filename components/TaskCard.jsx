"use client";

export default function TaskCard({
  task,
  toggleTask,
  deleteTask,
}) {
  const priorityClass =
    task.priority?.toLowerCase() || "medium";

  const statusClass =
    task.completed
      ? "done"
      : "pending";

  const formattedDate = task.createdAt
    ? new Date(task.createdAt).toLocaleDateString(
        "en-IN",
        {
          day: "numeric",
          month: "short",
          year: "numeric",
        }
      )
    : "";

  return (
    <article
      className={`task-card ${
        task.completed
          ? "completed-task"
          : ""
      }`}
    >

      {/* HEADER */}

      <div className="task-header">

        <div>

          <h3>
            {task.title}
          </h3>

          <p className="task-description">
            {task.description}
          </p>

        </div>

        <span
          className={`priority ${priorityClass}`}
        >
          {task.priority || "Medium"}
        </span>

      </div>

      {/* FOOTER */}

      <div className="task-footer">

        <div className="task-info">

          <span className={statusClass}>
            {task.completed
              ? "✓ Completed"
              : "◷ Pending"}
          </span>

          {formattedDate && (
            <span>
              Created {formattedDate}
            </span>
          )}

        </div>

        <div className="buttons">

          <button
            type="button"
            className="complete-btn"
            onClick={() =>
              toggleTask(task.id)
            }
          >
            {task.completed
              ? "↩ Mark Pending"
              : "✓ Complete"}
          </button>

          <button
            type="button"
            className="delete-btn"
            onClick={() =>
              deleteTask(task.id)
            }
          >
            🗑 Delete
          </button>

        </div>

      </div>

    </article>
  );
}