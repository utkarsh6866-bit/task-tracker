"use client";

import TaskCard from "./TaskCard";

export default function TaskList({
  tasks,
  toggleTask,
  deleteTask,
}) {
  if (tasks.length === 0) {
    return (
      <section className="task-list">
        <div>📋</div>

        <h2>No Tasks Found</h2>

        <p>
          You don't have any tasks yet.
          <br />
          Create your first task to get started.
        </p>
      </section>
    );
  }

  return (
    <section className="task-list">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
        />
      ))}
    </section>
  );
}