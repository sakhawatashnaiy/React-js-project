import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [search, setSearch] = useState("");

  // ✅ Load tasks from localStorage on mount
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks"));
    if (saved) setTasks(saved);
  }, []);

  // ✅ Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // ✅ Add task
  const addTask = () => {
    if (input.trim() === "") return alert("Please enter a task!");
    const newTask = {
      text: input.trim(),
      completed: false,
      createdAt: new Date().toLocaleString(),
    };
    setTasks([...tasks, newTask]);
    setInput("");
  };

  // ✅ Delete task
  const deleteTask = (index) => {
    if (window.confirm("Are you sure to delete this task?")) {
      setTasks(tasks.filter((_, i) => i !== index));
    }
  };

  // ✅ Toggle completed
  const toggleComplete = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
  };

  // ✅ Edit task
  const startEdit = (index) => {
    setEditIndex(index);
    setInput(tasks[index].text);
  };

  // ✅ Update task
  const updateTask = () => {
    if (input.trim() === "") return alert("Please enter a task!");
    const updated = [...tasks];
    updated[editIndex].text = input.trim();
    setTasks(updated);
    setEditIndex(null);
    setInput("");
  };

  // ✅ Clear all tasks
  const clearAll = () => {
    if (window.confirm("Are you sure to delete all tasks?")) {
      setTasks([]);
      localStorage.removeItem("tasks");
    }
  };

  // ✅ Filter tasks based on search
  const filtered = tasks.filter((t) =>
    t.text.toLowerCase().includes(search.toLowerCase())
  );

  // ✅ Stats
  const total = tasks.length;
  const done = tasks.filter((t) => t.completed).length;
  const pending = total - done;

  return (
    <div className="todo-container">
      <h1>📝 Todo App</h1>

      {/* 🔍 Search Bar */}
      <input
        type="text"
        placeholder="Search task..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      {/* ✏️ Input */}
      <div className="input-container">
        <input
          type="text"
          placeholder="Enter a new task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        {editIndex === null ? (
          <button onClick={addTask}>Add</button>
        ) : (
          <button onClick={updateTask} className="update-btn">
            Update
          </button>
        )}
      </div>

      {/* 📊 Stats */}
      <div className="stats">
        <p>Total: {total}</p>
        <p>✅ Done: {done}</p>
        <p>🕓 Pending: {pending}</p>
      </div>

      {/* 📋 Task List */}
      <ul className="task-list">
        {filtered.length === 0 ? (
          <p className="no-task">No tasks found</p>
        ) : (
          filtered.map((task, i) => (
            <li key={i} className={task.completed ? "completed" : ""}>
              <div className="task-info">
                <span onClick={() => toggleComplete(i)}>{task.text}</span>
                <small>{task.createdAt}</small>
              </div>
              <div>
                <button onClick={() => startEdit(i)} className="edit-btn">
                  ✏️
                </button>
                <button onClick={() => deleteTask(i)} className="delete-btn">
                  ❌
                </button>
              </div>
            </li>
          ))
        )}
      </ul>

      {/* 🗑️ Clear All */}
      {tasks.length > 0 && (
        <button onClick={clearAll} className="clear-btn">
          🗑️ Clear All
        </button>
      )}
    </div>
  );
}

export default App;

