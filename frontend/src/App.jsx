import { useEffect, useState, useCallback } from "react";
import Sidebar from "./components/Sidebar.jsx";
import Dashboard from "./components/Dashboard.jsx";
import TaskBoard from "./components/TaskBoard.jsx";
import TaskModal from "./components/TaskModal.jsx";
import ProjectModal from "./components/ProjectModal.jsx";
import * as api from "./api.js";

export default function App() {
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [statusFilter, setStatusFilter] = useState(null);
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadProjects = useCallback(async () => {
    setProjects(await api.getProjects());
  }, []);

  const loadTasks = useCallback(async () => {
    const params = {};
    if (selectedProjectId) params.project_id = selectedProjectId;
    if (statusFilter) params.status = statusFilter;
    setTasks(await api.getTasks(params));
  }, [selectedProjectId, statusFilter]);

  const loadStats = useCallback(async () => {
    setStats(await api.getStats());
  }, []);

  useEffect(() => {
    (async () => {
      setLoading(true);
      await Promise.all([loadProjects(), loadTasks(), loadStats()]);
      setLoading(false);
    })();
    // Solo en el montaje inicial
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    loadTasks();
  }, [selectedProjectId, statusFilter, loadTasks]);

  const refreshAll = async () => {
    await Promise.all([loadTasks(), loadStats(), loadProjects()]);
  };

  const handleSaveTask = async (data) => {
    if (editingTask) {
      await api.updateTask(editingTask.id, data);
    } else {
      await api.createTask(data);
    }
    setTaskModalOpen(false);
    setEditingTask(null);
    await refreshAll();
  };

  const handleToggleStatus = async (task, newStatus) => {
    await api.updateTask(task.id, { status: newStatus });
    await refreshAll();
  };

  const handleDeleteTask = async (task) => {
    await api.deleteTask(task.id);
    await refreshAll();
  };

  const handleCreateProject = async (data) => {
    await api.createProject(data);
    setProjectModalOpen(false);
    await loadProjects();
  };

  const handleDeleteProject = async (project) => {
    await api.deleteProject(project.id);
    if (selectedProjectId === project.id) setSelectedProjectId(null);
    await refreshAll();
  };

  return (
    <div className="app-shell">
      <Sidebar
        projects={projects}
        selectedProjectId={selectedProjectId}
        onSelectProject={setSelectedProjectId}
        onAddProject={() => setProjectModalOpen(true)}
        onDeleteProject={handleDeleteProject}
      />

      <main className="main-content">
        <header className="main-header">
          <div>
            <h1>TaskFlow</h1>
            <p className="subtitle">Organiza tus tareas y mide tu progreso</p>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => {
              setEditingTask(null);
              setTaskModalOpen(true);
            }}
          >
            + Nueva tarea
          </button>
        </header>

        {loading ? (
          <p className="loading">Cargando...</p>
        ) : (
          <>
            <Dashboard stats={stats} />

            <div className="filters">
              {["pending", "in_progress", "done"].map((s) => (
                <button
                  key={s}
                  className={`chip ${statusFilter === s ? "chip-active" : ""}`}
                  onClick={() => setStatusFilter(statusFilter === s ? null : s)}
                >
                  {s === "pending"
                    ? "Pendientes"
                    : s === "in_progress"
                    ? "En progreso"
                    : "Completadas"}
                </button>
              ))}
            </div>

            <TaskBoard
              tasks={tasks}
              onEdit={(task) => {
                setEditingTask(task);
                setTaskModalOpen(true);
              }}
              onToggleStatus={handleToggleStatus}
              onDelete={handleDeleteTask}
            />
          </>
        )}
      </main>

      {taskModalOpen && (
        <TaskModal
          task={editingTask}
          projects={projects}
          onSave={handleSaveTask}
          onClose={() => {
            setTaskModalOpen(false);
            setEditingTask(null);
          }}
        />
      )}

      {projectModalOpen && (
        <ProjectModal onSave={handleCreateProject} onClose={() => setProjectModalOpen(false)} />
      )}
    </div>
  );
}
