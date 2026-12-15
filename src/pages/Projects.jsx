import { useState } from "react";

function Projects({ projects, setProjects }) {
  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  const filteredProjects = projects.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  function saveProject(e) {
    e.preventDefault();

    if (!name.trim()) return;

    if (editId !== null) {
      setProjects(projects.map(p =>
        p.id === editId ? { ...p, name: name.trim() } : p
      ));

      setEditId(null);
    } else {
      setProjects([
        ...projects,
        { id: Date.now(), name: name.trim() }
      ]);
    }

    setName("");
  }

  function editProject(project) {
    setName(project.name);
    setEditId(project.id);
  }

  function deleteProject(id) {
    setProjects(projects.filter(p => p.id !== id));

    if (editId === id) {
      setEditId(null);
      setName("");
    }
  }

  return (
    <div>
      <h1>Projects</h1>
      <p>Create and manage your projects.</p>

      <form className="project-form" onSubmit={saveProject}>
        <input
          type="text"
          placeholder="Enter project name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />

        <button type="submit">
          {editId !== null ? "Update Project" : "Add Project"}
        </button>
      </form>

      <input
        className="search-input"
        placeholder="Search projects..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {filteredProjects.length === 0 && (
        <p>No projects found.</p>
      )}

      {filteredProjects.map(project => (
        <div className="project-card" key={project.id}>
          <h3>{project.name}</h3>

          <div>
            <button onClick={() => editProject(project)}>
              Edit
            </button>

            <button
              className="delete-btn"
              onClick={() => deleteProject(project.id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Projects;