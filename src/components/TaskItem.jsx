import { useState } from "react";

function TaskItem({ task, toggleTask, updateTask, deleteTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [error, setError] = useState("");

  const today = new Date();
  const todayString =
    `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  const isOverdue =
    !task.completed &&
    task.dueDate &&
    task.dueDate < todayString;

  const handleSave = () => {
    if (!editTitle.trim()) {
      setError("Title cannot be empty");
      return;
    }

    updateTask(task.id, editTitle.trim());
    setIsEditing(false);
    setError("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSave();
    }

    if (e.key === "Escape") {
      setEditTitle(task.title);
      setIsEditing(false);
      setError("");
    }
  };

  const handleDelete = () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (confirmDelete) {
      deleteTask(task.id);
    }
  };

  const formattedDate = task.dueDate
    ? new Date(task.dueDate + "T00:00:00").toLocaleDateString(
        "en-IN",
        {
          day: "numeric",
          month: "short",
          year: "numeric"
        }
      )
    : "No due date";

  return (
    <div className={`task-item ${task.completed ? "completed-task" : ""}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
        aria-label={`Mark ${task.title} as completed`}
      />

      <div className="task-details">
        {isEditing ? (
          <div className="edit-container">
            <input
              type="text"
              value={editTitle}
              onChange={(e) => {
                setEditTitle(e.target.value);
                setError("");
              }}
              onKeyDown={handleKeyDown}
              autoFocus
              aria-label="Edit task title"
            />

            <button onClick={handleSave} className="save-btn">
              Save
            </button>

            <button
              onClick={() => {
                setEditTitle(task.title);
                setIsEditing(false);
                setError("");
              }}
              className="cancel-btn"
            >
              Cancel
            </button>

            {error && <p className="error-message">{error}</p>}
          </div>
        ) : (
          <h3 className={task.completed ? "strike" : ""}>
            {task.title}
          </h3>
        )}

        <div className="task-meta">
          <span className={`priority ${task.priority.toLowerCase()}`}>
            {task.priority}
          </span>

          <span className="due-date">
            📅 {formattedDate}
          </span>

          {isOverdue && (
            <span className="overdue">Overdue</span>
          )}
        </div>
      </div>

      <div className="task-actions">
        {!isEditing && (
          <button
            className="edit-btn"
            onClick={() => {
              setEditTitle(task.title);
              setIsEditing(true);
            }}
            aria-label={`Edit ${task.title}`}
          >
            ✎
          </button>
        )}

        <button
          className="delete-btn"
          onClick={handleDelete}
          aria-label={`Delete ${task.title}`}
        >
          🗑
        </button>
      </div>
    </div>
  );
}

export default TaskItem;