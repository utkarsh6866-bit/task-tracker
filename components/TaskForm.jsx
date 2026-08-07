"use client";

import { useState } from "react";

export default function TaskForm({ addTask }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const cleanTitle = title.trim();
    const cleanDescription = description.trim();

    if (!cleanTitle) {
      setError("Please enter a task title.");
      return;
    }

    if (!cleanDescription) {
      setError("Please enter a task description.");
      return;
    }

    const newTask = {
      id: Date.now(),
      title: cleanTitle,
      description: cleanDescription,
      priority,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    addTask(newTask);

    setTitle("");
    setDescription("");
    setPriority("Medium");
    setError("");
  };

  return (
    <form
      className="task-form"
      onSubmit={handleSubmit}
    >

      <div className="task-form-header">

        <div className="task-form-icon">
          ✦
        </div>

        <h2>Add New Task</h2>

      </div>

      <p>
        Create a task and keep your day organized.
      </p>

      {error && (
        <div className="error">
          {error}
        </div>
      )}

      {/* TITLE */}
      <div className="form-group">

        <label htmlFor="task-title">
          Task Title <span>*</span>
        </label>

        <input
          id="task-title"
          type="text"
          value={title}
          onChange={(event) =>
            setTitle(event.target.value)
          }
          placeholder="e.g. Complete Java assignment"
        />

      </div>

      {/* DESCRIPTION */}
      <div className="form-group">

        <label htmlFor="task-description">
          Description <span>*</span>
        </label>

        <textarea
          id="task-description"
          value={description}
          onChange={(event) =>
            setDescription(event.target.value)
          }
          placeholder="Describe what you need to do..."
        />

      </div>

      {/* PRIORITY */}
      <div className="form-group">

        <label htmlFor="task-priority">
          Priority
        </label>

        <select
          id="task-priority"
          value={priority}
          onChange={(event) =>
            setPriority(event.target.value)
          }
        >
          <option value="High">
            High
          </option>

          <option value="Medium">
            Medium
          </option>

          <option value="Low">
            Low
          </option>
        </select>

        <small>
          Choose the importance of this task.
        </small>

      </div>

      <button type="submit">
        + Add Task
      </button>

    </form>
  );
}