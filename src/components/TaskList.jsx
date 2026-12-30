import TaskItem from "./TaskItem";

function TaskList({
  tasks,
  toggleTask,
  updateTask,
  deleteTask
}) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📋</div>

        <h3>No tasks found</h3>

        <p>
          Try adding a new task or changing your filters.
        </p>
      </div>
    );
  }

  return (
    <div className="task-list">

      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          toggleTask={toggleTask}
          updateTask={updateTask}
          deleteTask={deleteTask}
        />
      ))}

    </div>
  );
}

export default TaskList;