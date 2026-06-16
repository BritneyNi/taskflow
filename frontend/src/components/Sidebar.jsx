export default function Sidebar({
  projects,
  selectedProjectId,
  onSelectProject,
  onAddProject,
  onDeleteProject,
}) {
  return (
    <aside className="sidebar">
      <h2 className="sidebar-title">Proyectos</h2>
      <ul className="project-list">
        <li
          className={`project-item ${selectedProjectId === null ? "active" : ""}`}
          onClick={() => onSelectProject(null)}
        >
          <span className="dot" style={{ backgroundColor: "#94a3b8" }} />
          Todas las tareas
        </li>
        {projects.map((project) => (
          <li
            key={project.id}
            className={`project-item ${selectedProjectId === project.id ? "active" : ""}`}
          >
            <span
              className="dot"
              style={{ backgroundColor: project.color }}
              onClick={() => onSelectProject(project.id)}
            />
            <span onClick={() => onSelectProject(project.id)} className="project-name">
              {project.name}
            </span>
            <button
              className="icon-btn"
              title="Eliminar proyecto"
              onClick={() => onDeleteProject(project)}
            >
              x
            </button>
          </li>
        ))}
      </ul>
      <button className="btn btn-outline" onClick={onAddProject}>
        + Nuevo proyecto
      </button>
    </aside>
  );
}
