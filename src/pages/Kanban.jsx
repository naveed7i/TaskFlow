function Kanban({ tasks, projects, setTasks }) {
  const statuses = ["To Do", "In Progress", "Completed"];

  function changeStatus(id, status) {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, status } : task
    ));
  }

  return (
    <div>
      <h1>Kanban Board</h1>
      <p>Organize and track your task progress.</p>

      <div className="kanban-board">
        {statuses.map(status => (
          <div className="kanban-column" key={status}>
            <h3>{status}</h3>

            {tasks.filter(t => t.status === status).map(task => (
              <div className="kanban-card" key={task.id}>
                <h4>{task.title}</h4>

                <p>Project: {projects.find(
                  p => p.id === task.projectId
                )?.name}</p>

                <p>Priority: {task.priority}</p>
                <p>Deadline: {task.deadline}</p>

                <select
                  value={task.status}
                  onChange={e =>
                    changeStatus(task.id, e.target.value)
                  }
                >
                  {statuses.map(s => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
            ))}

            {!tasks.some(t => t.status === status) && (
              <p>No tasks</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Kanban;