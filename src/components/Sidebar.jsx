import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h3>Menu</h3>

      <NavLink to="/" end>Dashboard</NavLink>
      <NavLink to="/projects">Projects</NavLink>
      <NavLink to="/tasks">Tasks</NavLink>
      <NavLink to="/kanban">Kanban Board</NavLink>
    </aside>
  );
}

export default Sidebar;