function Dashboard({ projects, tasks }) {
  const completed = tasks.filter(
    task => task.status === "Completed"
  ).length;

  const pending = tasks.length - completed;

  const progress = tasks.length === 0
    ? 0
    : Math.round((completed / tasks.length) * 100);

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome to TaskFlow! Manage your projects and tasks.</p>

      <div className="dashboard-cards">

        <div className="stat-card">
          <h3>Total Projects</h3>
          <h2>{projects.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Total Tasks</h3>
          <h2>{tasks.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Completed Tasks</h3>
          <h2>{completed}</h2>
        </div>

        <div className="stat-card">
          <h3>Pending Tasks</h3>
          <h2>{pending}</h2>
        </div>

      </div>

      <div className="progress-card">
        <h3>Overall Progress</h3>
        <p>{progress}% Tasks Completed</p>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;