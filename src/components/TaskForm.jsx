import { useState } from "react";

function TaskForm({ addTask }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Task title is required!");
      return;
    }

    addTask({
      title: title.trim(),
      priority,
      dueDate: dueDate || null,
      completed: false
    });

    setTitle("");
    setPriority("Medium");
    setDueDate("");
    setError("");
  };

  return (
    <div className="task-form-card">
      <h2>Add New Task</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Task Title</label>

          <input
            type="text"
            placeholder="Enter your task..."
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setError("");
            }}
          />

          {error && <p className="error-message">{error}</p>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Priority</label>

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div className="form-group">
            <label>Due Date</label>

            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>
        </div>

        <button type="submit" className="add-btn">
          + Add Task
        </button>
      </form>
    </div>
  );
}

export default TaskForm;