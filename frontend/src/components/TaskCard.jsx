const STATUS_LABEL = {
  pending: "Pendiente",
  in_progress: "En progreso",
  done: "Completada",
};

const PRIORITY_LABEL = {
  low: "Baja",
  medium: "Media",
  high: "Alta",
};

export default function TaskCard({ task, onEdit, onToggleStatus, onDelete }) {
  const isOverdue =
    task.due_date &&
    task.status !== "done" &&
    new Date(task.due_date) < new Date(new Date().toDateString());

  return (
    <div className={`task-card priority-${task.priority} ${task.status === "done" ? "done" : ""}`}>
      <div className="task-card-header">
        <h4>{task.title}</h4>
        <span className={`badge badge-${task.priority}`}>{PRIORITY_LABEL[task.priority]}</span>
      </div>

      {task.description && <p className="task-description">{task.description}</p>}

      <div className="task-meta">
        <span className={`status-pill status-${task.status}`}>{STATUS_LABEL[task.status]}</span>
        {task.due_date && (
          <span className={`due-date ${isOverdue ? "overdue" : ""}`}>
            {isOverdue ? "Vencida: " : "Vence: "}
            {task.due_date}
          </span>
        )}
      </div>

      <div className="task-actions">
        <select value={task.status} onChange={(e) => onToggleStatus(task, e.target.value)}>
          <option value="pending">Pendiente</option>
          <option value="in_progress">En progreso</option>
          <option value="done">Completada</option>
        </select>
        <button className="icon-btn" onClick={() => onEdit(task)}>
          Editar
        </button>
        <button className="icon-btn danger" onClick={() => onDelete(task)}>
          Eliminar
        </button>
      </div>
    </div>
  );
}
