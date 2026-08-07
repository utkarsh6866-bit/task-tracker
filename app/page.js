"use client";

import { useEffect, useState } from "react";

import Header from "../components/Header";
import ThemeToggle from "../components/ThemeToggle";
import TaskStats from "../components/TaskStats";
import SearchBar from "../components/SearchBar";
import FilterButtons from "../components/FilterButtons";
import TaskList from "../components/TaskList";
import TaskForm from "../components/TaskForm";
import Footer from "../components/Footer";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [theme, setTheme] = useState("dark");

  // --------------------------------
  // LOAD DATA FROM LOCAL STORAGE
  // --------------------------------

  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    const savedTheme = localStorage.getItem("theme");

    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch (error) {
        console.error("Failed to load tasks:", error);
        setTasks([]);
      }
    }

    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  // --------------------------------
  // SAVE TASKS
  // --------------------------------

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // --------------------------------
  // SAVE THEME
  // --------------------------------

  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  // --------------------------------
  // ADD TASK
  // --------------------------------

  const addTask = (task) => {
    setTasks((previousTasks) => [
      task,
      ...previousTasks,
    ]);
  };

  // --------------------------------
  // DELETE TASK
  // --------------------------------

  const deleteTask = (id) => {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== id)
    );
  };

  // --------------------------------
  // TOGGLE TASK
  // --------------------------------

  const toggleTask = (id) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed,
            }
          : task
      )
    );
  };

  // --------------------------------
  // SEARCH + FILTER
  // --------------------------------

  const filteredTasks = tasks.filter((task) => {
    const title =
      task.title?.toLowerCase() || "";

    const description =
      task.description?.toLowerCase() || "";

    const searchText = search.toLowerCase();

    const matchesSearch =
      title.includes(searchText) ||
      description.includes(searchText);

    const matchesFilter =
      filter === "All"
        ? true
        : filter === "Completed"
        ? task.completed
        : !task.completed;

    return matchesSearch && matchesFilter;
  });

  // --------------------------------
  // UI
  // --------------------------------

  return (
    <main className="container">

      {/* HEADER */}
      <div className="top-bar">

        <Header />

        <ThemeToggle
          theme={theme}
          setTheme={setTheme}
        />

      </div>

      {/* STATISTICS */}
      <TaskStats tasks={tasks} />

      {/* MAIN DASHBOARD */}
      <div className="dashboard">

        {/* LEFT SIDE */}
        <div className="left-panel">

          <div className="controls">

            <SearchBar
              search={search}
              setSearch={setSearch}
            />

            <FilterButtons
              filter={filter}
              setFilter={setFilter}
            />

          </div>

          <TaskList
            tasks={filteredTasks}
            toggleTask={toggleTask}
            deleteTask={deleteTask}
          />

        </div>

        {/* RIGHT SIDE */}
        <div className="right-panel">

          <TaskForm
            addTask={addTask}
          />

        </div>

      </div>

      {/* FOOTER */}
      <Footer />

    </main>
  );
}