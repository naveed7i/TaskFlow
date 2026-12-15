function TaskCard({
  task, projectName, onEdit, onDelete, onStatusChange
}) {
  return (
    <div className="task-card">
      <h3>{task.title}</h3>

      <p>Project: {projectName}</p>
      <p>Priority: {task.priority}</p>
      <p>Deadline: {task.deadline}</p>

      <select
        value={task.status}
        onChange={e =>
          onStatusChange(task.id, e.target.value)
        }
      >
        <option>To Do</option>
        <option>In Progress</option>
        <option>Completed</option>
      </select>

      <div className="task-actions">
        <button onClick={() => onEdit(task)}>
          Edit
        </button>

        <button className="delete-btn"
          onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskCard;