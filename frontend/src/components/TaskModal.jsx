import { useState } from "react";

export default function TaskModal({ task, projects, onSave, onClose }) {
  const [form, setForm] = useState({
    title: task?.title || "",
    description: task?.description || "",
    status: task?.status || "pending",
    priority: task?.priority || "medium",
    due_date: task?.due_date || "",
    project_id: task?.project_id || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...form,
      due_date: form.due_date || null,
      project_id: form.project_id ? Number(form.project_id) : null,
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
        <h3>{task ? "Editar tarea" : "Nueva tarea"}</h3>

        <label>
          Titulo
          <input name="title" value={form.title} onChange={handleChange} required />
        </label>

        <label>
          Descripcion
          <textarea name="description" value={form.description} onChange={handleChange} rows={3} />
        </label>

        <div className="form-row">
          <label>
            Estado
            <select name="status" value={form.status} onChange={handleChange}>
              <option value="pending">Pendiente</option>
              <option value="in_progress">En progreso</option>
              <option value="done">Completada</option>
            </select>
          </label>

          <label>
            Prioridad
            <select name="priority" value={form.priority} onChange={handleChange}>
              <option value="low">Baja</option>
              <option value="medium">Media</option>
              <option value="high">Alta</option>
            </select>
          </label>
        </div>

        <div className="form-row">
          <label>
            Fecha limite
            <input type="date" name="due_date" value={form.due_date} onChange={handleChange} />
          </label>

          <label>
            Proyecto
            <select name="project_id" value={form.project_id} onChange={handleChange}>
              <option value="">Sin proyecto</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="modal-actions">
          <button type="button" className="btn btn-outline" onClick={onClose}>
            Cancelar
          </button>
          <button type="submit" className="btn btn-primary">
            Guardar
          </button>
        </div>
      </form>
    </div>
  );
}
