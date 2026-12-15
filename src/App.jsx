import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import Tasks from "./pages/Tasks";
import Kanban from "./pages/Kanban";
import "./App.css";

function App() {
  const [projects, setProjects] = useState(() => {
    return JSON.parse(localStorage.getItem("projects")) || [];
  });

  const [tasks, setTasks] = useState(() => {
    return JSON.parse(localStorage.getItem("tasks")) || [];
  });

  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function updateProjects(newProjects) {
    setProjects(newProjects);

    setTasks(oldTasks => oldTasks.filter(task =>
      newProjects.some(p => p.id === task.projectId)
    ));
  }

  return (
    <BrowserRouter>
      <Navbar />

      <div className="layout">
        <Sidebar />

        <main className="content">
          <Routes>
            <Route path="/" element={
              <Dashboard projects={projects} tasks={tasks} />
            } />

            <Route path="/projects" element={
              <Projects
                projects={projects}
                setProjects={updateProjects}
              />
            } />

            <Route path="/tasks" element={
              <Tasks
                projects={projects}
                tasks={tasks}
                setTasks={setTasks}
              />
            } />

            <Route path="/kanban" element={
              <Kanban
                tasks={tasks}
                projects={projects}
                setTasks={setTasks}
              />
            } />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;