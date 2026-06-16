import TaskCard from "./TaskCard.jsx";

export default function TaskBoard({ tasks, onEdit, onToggleStatus, onDelete }) {
  if (tasks.length === 0) {
    return <p className="empty-state">No hay tareas que coincidan con el filtro actual.</p>;
  }

  return (
    <div className="task-grid">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onEdit={onEdit}
          onToggleStatus={onToggleStatus}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
