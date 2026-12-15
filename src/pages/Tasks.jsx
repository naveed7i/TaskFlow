import { useState } from "react";
import TaskCard from "../components/TaskCard";

function Tasks({ projects, tasks, setTasks }) {
  const [title, setTitle] = useState("");
  const [projectId, setProjectId] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [deadline, setDeadline] = useState("");
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
const [filterStatus, setFilterStatus] = useState("All");
const [filterPriority, setFilterPriority] = useState("All");

const filteredTasks = tasks.filter(task =>
  task.title.toLowerCase().includes(search.toLowerCase()) &&
  (filterStatus === "All" || task.status === filterStatus) &&
  (filterPriority === "All" || task.priority === filterPriority)
);

  function saveTask(e) {
    e.preventDefault();

    if (!title.trim() || !projectId) return;

    const data = {
      title: title.trim(),
      projectId: Number(projectId),
      priority,
      deadline
    };

    if (editId !== null) {
      setTasks(tasks.map(t =>
        t.id === editId ? { ...t, ...data } : t
      ));
    } else {
      setTasks([...tasks, {
        ...data,
        id: Date.now(),
        status: "To Do"
      }]);
    }

    setTitle("");
    setProjectId("");
    setPriority("Medium");
    setDeadline("");
    setEditId(null);
  }

  function editTask(task) {
    setTitle(task.title);
    setProjectId(String(task.projectId));
    setPriority(task.priority);
    setDeadline(task.deadline);
    setEditId(task.id);
  }

  function deleteTask(id) {
    setTasks(tasks.filter(t => t.id !== id));

    if (editId === id) {
      setEditId(null);
      setTitle("");
      setProjectId("");
      setPriority("Medium");
      setDeadline("");
    }
  }

  function updateStatus(id, status) {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, status } : t
    ));
  }

  return (
    <div>
      <h1>Tasks</h1>
      <p>Create and manage your project tasks.</p>

      <form className="task-form" onSubmit={saveTask}>
        <input
          placeholder="Enter task name"
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
        />

        <select value={projectId}
          onChange={e => setProjectId(e.target.value)}
          required>
          <option value="">Select Project</option>

          {projects.map(p => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>

        <select value={priority}
          onChange={e => setPriority(e.target.value)}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <input type="date"
          value={deadline}
          onChange={e => setDeadline(e.target.value)}
          required
        />

        <button type="submit">
          {editId !== null ? "Update Task" : "Add Task"}
        </button>
      </form>

      {projects.length === 0 && (
        <p>Please create a project first.</p>
      )}

      <div className="filter-bar">
  <input
    placeholder="Search tasks..."
    value={search}
    onChange={e => setSearch(e.target.value)}
  />

  <select
    value={filterStatus}
    onChange={e => setFilterStatus(e.target.value)}
  >
    <option value="All">All Statuses</option>
    <option>To Do</option>
    <option>In Progress</option>
    <option>Completed</option>
  </select>

  <select
    value={filterPriority}
    onChange={e => setFilterPriority(e.target.value)}
  >
    <option value="All">All Priorities</option>
    <option>Low</option>
    <option>Medium</option>
    <option>High</option>
  </select>
</div>

{filteredTasks.length === 0 && <p>No tasks found.</p>}

      {filteredTasks.map(task => (
        <TaskCard
          key={task.id}
          task={task}
          projectName={projects.find(
            p => p.id === task.projectId
          )?.name || "Deleted Project"}
          onEdit={editTask}
          onDelete={deleteTask}
          onStatusChange={updateStatus}
        />
      ))}
    </div>
  );
}

export default Tasks;